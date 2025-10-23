#include "ACAPinc.h"
#include "APIdefs_Registration.h"
#include "APIdefs_Communication.h" // <-- ADD THIS HEADER
#include "ObjectState.hpp"


extern "C" {
    GSErrCode __ACENV_CALL RegisterInterface (void);
    GSErrCode __ACENV_CALL Initialize (void);
    GSErrCode __ACENV_CALL FreeData (void);
}
// Custom command class to handle requests from React via JSON API
class WebRequestHandler : public API_AddOnCommand {
public:
    virtual GS::String GetNamespace() const override { return "BenimWebEklenti"; }
    virtual GS::String GetName() const override { return "IslemYap"; }
    virtual GS::Optional<GS::UniString> GetSchemaDefinitions() const override { return GS::NoValue; }
    virtual GS::Optional<GS::UniString> GetInputParametersSchema() const override {
        return "{\"type\": \"object\", \"properties\": {\"mesaj\": {\"type\": \"string\"}}, \"required\": [\"mesaj\"]}";
    }
    virtual GS::Optional<GS::UniString> GetResponseSchema() const override {
        return "{\"type\": \"object\", \"properties\": {\"sonuc\": {\"type\": \"string\"}}}";
    }
    virtual API_AddOnCommandExecutionPolicy GetExecutionPolicy() const override {
        return APIAddOnCommandExecutionPolicy_SilentMode;
    }
    virtual bool IsProcessWindowVisible() const override { return false; }
    virtual void OnResponseValidationFailed(const GS::ObjectState& /*response*/) const override {}

    virtual GS::ObjectState Execute(const GS::ObjectState& parameters, GS::ProcessControl& /*processControl*/) const override {
        GS::UniString mesaj;
        parameters.Get("mesaj", mesaj);
        ACAPI_WriteReport(mesaj.ToCStr().Get(), false);

        GS::ObjectState response;
        response.Add("sonuc", "İşlem tamamlandı!");
        return response;
    }
};

// Menu command handler function
static GSErrCode __ACENV_CALL MenuCommandHandler(const API_MenuParams* /*menuParams*/) {
    ACAPI_WriteReport("Harika, eklentim ArchiCAD içinde çalışıyor ve JSON API hazır!", false);
    return NoError;
}

// vvvvvvv  FIX THE SYNTAX FOR THE FUNCTIONS BELOW vvvvvvv

// Called when the add-on is loaded to register a menu command
GSErrCode __ACENV_CALL RegisterInterface(void) {
    return ACAPI_Register_Menu(12345, 0, "Benim Web Eklentim", MenuCode_Options, MenuFlag_Default);
}

// Called when the add-on is initialized
GSErrCode __ACENV_CALL Initialize(void) {
    GSErrCode err = ACAPI_Install_MenuHandler(12345, MenuCommandHandler);
    if (err == NoError) {
        err = ACAPI_AddOnAddOnCommunication_InstallAddOnCommandHandler(new WebRequestHandler());
    }
    return err;
}

// Called when the add-on is unloaded
GSErrCode __ACENV_CALL FreeData(void) {
    return NoError;
}