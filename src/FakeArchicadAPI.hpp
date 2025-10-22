#pragma once
#include <string>

/*
 * Define a simple Wall structure that represents
 * the basic attributes of a wall in ArchiCAD.
 */
struct Wall {
    std::string guid;   // Unique identifier for the wall (e.g., "aa2e8cea")
    std::string name;   // The name of the wall (e.g., "Basic Wall")
    std::string type;   // The type of wall (e.g., "Straight", "Curved")
    double height;      // Wall height in millimeters or meters, depending on context
};

/*
 * FakeArchicadAPI is a mock (simulated) version of the real ArchiCAD API.
 * It provides dummy implementations to mimic wall creation behavior
 * without requiring a licensed ArchiCAD SDK.
 */
class FakeArchicadAPI {
public:
    // Creates and returns a dummy Wall object with sample data.
    static Wall CreateDummyWall();

    // Generates a random GUID string for identifying the wall.
    static std::string GenerateGUID();
};
