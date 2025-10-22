#include "httplib.h"
#include "FakeArchicadAPI.hpp"
#include "nlohmann/json.hpp"

using json = nlohmann::json;
using namespace httplib;

int main()
{
    Server svr;

    svr.Options("/createWall", [](const Request &, Response &res)
                {
    res.set_header("Access-Control-Allow-Origin", "*");
    res.set_header("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
    res.set_header("Access-Control-Allow-Headers", "Content-Type");
    res.status = 200; });

   // Server.cpp içindeki Post handler'ı

svr.Post("/createWall", [](const Request &req, Response &res) {
    printf("Request received to generate a wall...\n");

    try {
        json params = json::parse(req.body);

        // Backend "iş mantığı" burada devreye giriyor.
        // Mesela, backend her zaman kendi standart kalınlığını kullanabilir.
        double length = params.value("length", 4000.0);
        double height = params.value("height", 3000.0);
        double thickness = 200.0; // Kalınlık backend tarafından belirlendi.

        // Yeni bir GUID oluştur
        std::string guid = FakeArchicadAPI::GenerateGUID(); // Bu fonksiyonu tekrar ekleyebiliriz

        // "Resmi" duvar nesnesini oluştur ve geri döndür
        json confirmedWall = {
            {"guid", guid},
            {"name", "Generated Wall"},
            {"length", length},
            {"height", height},
            {"thickness", thickness}
        };
         res.set_header("Access-Control-Allow-Origin", "*");
        res.set_content(confirmedWall.dump(), "application/json");
        printf("Sent confirmed wall data back to UI.\n");

    } catch (const std::exception& e) {
        // Hata durumunda
        res.status = 400; // Bad Request
        res.set_content(R"({"error": "Invalid JSON format"})", "application/json");
        printf("Error parsing request body: %s\n", e.what());
    }



});

    // Sunucuyu başlatmadan önce bir mesaj yazdıralım
    printf("C++ Mock Server listening on http://localhost:8001\n");
    svr.listen("localhost", 8001);

    return 0;
}