cmake_minimum_required(VERSION 3.12)
project(FakeArchicadAddon)

set(CMAKE_CXX_STANDARD 17)


include_directories(${CMAKE_SOURCE_DIR}/vendor)

add_executable(addon Server.cpp FakeArchicadAPI.cpp)
target_include_directories(addon PRIVATE .)


