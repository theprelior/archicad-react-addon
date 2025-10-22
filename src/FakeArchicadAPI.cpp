#include "FakeArchicadAPI.hpp"
#include <random>
#include <sstream>

/*Construction of Dummy Wall */

Wall FakeArchicadAPI::CreateDummyWall() {
    Wall wall;
    wall.guid = GenerateGUID();
    wall.name = "Basic Wall";
    wall.type = "Straight";
    wall.height = 3000.0;
    return wall;
}

/*Generates Unique UID */
std::string FakeArchicadAPI::GenerateGUID() {
    std::stringstream ss;
    std::random_device rd;
    for (int i = 0; i < 8; ++i)
        ss << std::hex << (rd() % 16);
    return ss.str();
}
