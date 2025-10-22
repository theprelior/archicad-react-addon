#pragma once
#include <string>

struct Wall {
    std::string guid;
    std::string name;
    std::string type;
    double height;
};

class FakeArchicadAPI {
public:
    static Wall CreateDummyWall();
public:
    static std::string GenerateGUID();
};
