// --- Libraries ---
// 1. httplib: A simple, single-header C++ HTTP/HTTPS server library.
// Used to create our mock server and handle requests from the React UI.
#include "httplib.h" 

// 2. FakeArchicadAPI: Our custom utility class.
// Used to simulate ArchiCAD-specific logic, like generating a GUID.
#include "FakeArchicadAPI.hpp"

// 3. nlohmann/json: A popular single-header C++ JSON library.
// Used to parse JSON data received from the React UI and serialize JSON data to send back.
#include "nlohmann/json.hpp"

// --- Namespaces ---
// Simplify code by avoiding "std::", "httplib::", and "nlohmann::" prefixes.
using json = nlohmann::json;
using namespace httplib;

/**
 * @brief Main function to run the C++ Mock Server.
 * This server simulates the ArchiCAD C++ Add-on backend.
 */
int main()
{
    // Initialize the HTTP server object
    Server svr;

    // --- CORS Preflight Request Handler (OPTIONS) ---
    // Browsers send an "OPTIONS" request (called a preflight request) before a POST
    // request to a different origin (e.g., React@5173 -> C++@8001).
    // We must respond with the correct headers to tell the browser "it's safe".
    svr.Options("/createWall", [](const Request &, Response &res)
    {
        // Allow requests from any origin (e.g., our React app)
        res.set_header("Access-Control-Allow-Origin", "*");
        // Specify allowed HTTP methods
        res.set_header("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
        // Specify allowed request headers
        res.set_header("Access-Control-Allow-Headers", "Content-Type");
        // Respond with "200 OK" to approve the preflight request
        res.status = 200; 
    });


    // --- Main API Endpoint (POST /createWall) ---
    // This endpoint listens for POST requests from the React UI to create a wall.
    svr.Post("/createWall", [](const Request &req, Response &res) 
    {
        // Log that a request has been received
        printf("Request received to generate a wall...\n");

        // Add the CORS header to the *actual* response as well
        res.set_header("Access-Control-Allow-Origin", "*");

        try {
            // --- 1. Parse Request ---
            // Parse the incoming JSON body from the request
            json params = json::parse(req.body);

            // --- 2. Backend Business Logic ---
            // This is where the real add-on would use the ArchiCAD API.
            // Here, we simulate that logic.
            // We read the parameters sent from the UI, providing defaults if they are missing.
            double length = params.value("length", 4000.0);
            double height = params.value("height", 3000.0);
            
            // We can also enforce backend-only rules.
            // For example, the thickness is determined by the backend, not the UI.
            double thickness = 200.0; // Thickness is defined by the backend.

            // Simulate creating a new unique identifier (GUID)
            std::string guid = FakeArchicadAPI::GenerateGUID();

            // --- 3. Create Response ---
            // Create a "confirmed" JSON object to send back to the UI.
            // This represents the "official" wall data created by the backend.
            json confirmedWall = {
                {"guid", guid},
                {"name", "Generated Wall"},
                {"length", length},
                {"height", height},
                {"thickness", thickness}
            };

            // Set the content-type and send the JSON data as a string
            res.set_content(confirmedWall.dump(), "application/json");
            
            // Log successful processing
            printf("Sent confirmed wall data back to UI.\n");

        } catch (const std::exception& e) {
            // --- Error Handling ---
            // If the incoming JSON is malformed (e.g., req.body is not valid JSON)
            // catch the exception and send a 400 Bad Request error back to the UI.
            res.status = 400; // Bad Request
            res.set_content(R"({"error": "Invalid JSON format"})", "application/json");
            
            // Log the specific parsing error
            printf("Error parsing request body: %s\n", e.what());
        }
    });

    // --- Start Server ---
    // Log that the server is starting
    printf("C++ Mock Server listening on http://localhost:8001\n");
    
    // Start the server and listen for connections on port 8001
    svr.listen("localhost", 8001);

    return 0; // Exit program
}
