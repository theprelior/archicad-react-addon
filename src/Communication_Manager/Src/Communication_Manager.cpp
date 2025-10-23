//
// API Gerekli Başlık Dosyaları
//
#include "ACAPinc.h"
#include "APIdefs_Registration.h"
#include "APIdefs_Communication.h" // Artık yeni DevKit'te bu dosya olacak!
#include "APIdefs_Elements.h"
#include "APIdefs_Attributes.h"
#include "ObjectState.hpp"
#include "GSUnID.hpp"

// Gerekli fonksiyon bildirimleri
extern "C" {
    GSErrCode __ACENV_CALL RegisterInterface (void);
    GSErrCode __ACENV_CALL Initialize (void);
    GSErrCode __ACENV_CALL FreeData (void);
}

//
// Hata ayıklama için basit bir raporlama fonksiyonu
//
static void WriteReport(const GS::String& message)
{
    ACAPI_WriteReport(message, false);
}

//
// GEREKSİNİM 1: React'ten gelen "Duvar Yarat" komutunu işleyen sınıf
//
class CreateWallCommandHandler : public API_AddOnCommand {
public:
    // Komutun JSON API'deki adı (React'ten böyle çağrılacak)
    virtual GS::String GetNamespace() const override { return "Task"; }
    virtual GS::String GetName() const override { return "CreateWall"; }

    // React'ten herhangi bir parametre beklemiyoruz
    virtual GS::Optional<GS::UniString> GetInputParametersSchema() const override { return GS::NoValue; }

    // React'e duvarın bilgilerini bu formatta döndüreceğiz
    virtual GS::Optional<GS::UniString> GetResponseSchema() const override {
        return "{\"type\": \"object\", \"properties\": {\"guid\": {\"type\": \"string\"}, \"id\": {\"type\": \"string\"}, \"height\": {\"type\": \"number\"}}}";
    }

    // Arka planda sessizce çalış
    virtual API_AddOnCommandExecutionPolicy GetExecutionPolicy() const override {
        return APIAddOnCommandExecutionPolicy_SilentMode;
    }

    // Komut çalıştığında bu ana fonksiyon tetiklenir
    virtual GS::ObjectState Execute(const GS::ObjectState& /*parameters*/, GS::ProcessControl& /*processControl*/) const override {

        API_Element wallElement = {};
        API_ElementMemo wallMemo = {};
        GSErrCode err;

        // 1. Duvarın tipini ayarla
        wallElement.header.typeID = API_WallID;
        err = ACAPI_Element_GetDefaults(&wallElement, &wallMemo);
        if (err != NoError) {
            WriteReport("Duvar varsayılanları alınamadı.");
            return GS::ObjectState(); // Hata durumunda boş obje döndür
        }

        // 2. Duvarın geometrisini ayarla (Orijine yakın basit bir duvar)
        wallElement.wall.begC = { 0.0, 0.0 };
        wallElement.wall.endC = { 5.0, 0.0 }; // 5 metre uzunluğunda
        wallElement.wall.height = 3.0;        // 3 metre yükseklik
        wallElement.wall.referenceLine = APIWl_RefLine_Center;

        // 3. Duvarı Yarat!
        err = ACAPI_Element_Create(&wallElement, &wallMemo);
        if (err != NoError) {
            WriteReport("Duvar yaratılamadı.");
            return GS::ObjectState();
        }

        // 4. Yaratılan duvarın bilgilerini al (Gereksinim 1c)
        API_Elem_Head header = wallElement.header;
        GS::UniString guidStr = APIGuidToString(header.guid);
        GS::UniString idStr = "";
        
        // Element ID'sini (varsa) al
        if (header.hasMemo) {
            API_ElementMemo idMemo = {};
            ACAPI_Element_GetMemo(header.guid, &idMemo, APIMemoMask_ElemID);
            if (idMemo.elemID != nullptr) {
                idStr = *idMemo.elemID;
            }
            ACAPI_DisposeElemMemoHdls(&idMemo);
        }

        // 5. React'e göndermek için JSON objesini oluştur
        GS::ObjectState response;
        response.Add("guid", guidStr);
        response.Add("id", idStr);
        response.Add("height", wallElement.wall.height);
        
        WriteReport("Duvar başarıyla yaratıldı: " + guidStr);
        
        ACAPI_DisposeElemMemoHdls(&wallMemo);
        return response;
    }
};

// Menüye tıklandığında çalışacak fonksiyon
static GSErrCode __ACENV_CALL MenuCommandHandler(const API_MenuParams* /*menuParams*/)
{
    WriteReport("Eklenti Yüklendi. JSON API komutları hazır.");
    return NoError;
}

// Eklenti yüklendiğinde menüleri kaydeder
GSErrCode __ACENV_CALL RegisterInterface(void)
{
    return ACAPI_Register_Menu(32500, 0, "Benim Web Eklentim", MenuCode_Options, MenuFlag_Default);
}

// Eklenti başlatıldığında menüye ve JSON API'ye komutları ekler
GSErrCode __ACENV_CALL Initialize(void)
{
    GSErrCode err = ACAPI_Install_MenuHandler(32500, MenuCommandHandler);
    if (err != NoError)
        WriteReport("Menü işleyicisi kurulamadı.");

    // En önemli kısım: CreateWall komutumuzu ArchiCAD JSON API'ye kaydediyoruz
    err = ACAPI_AddOnAddOnCommunication_InstallAddOnCommandHandler(new CreateWallCommandHandler());
    if (err != NoError)
        WriteReport("JSON komutu 'Task.CreateWall' kurulamadı.");

    return err;
}

// Eklenti kapatıldığında çağrılır
GSErrCode __ACENV_CALL FreeData(void)
{
    return NoError;
}
