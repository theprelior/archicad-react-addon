cmake_minimum_required(VERSION 3.16)
project(ArchicadMainExample)

# C++20 standardı
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Archicad API DevKit dizini (bunu kendi path'ine göre değiştir)
set(AC_API_DEVKIT_DIR "${CMAKE_CURRENT_LIST_DIR}/../..")

# Include dizinleri
include_directories(
    ${AC_API_DEVKIT_DIR}/Support/Inc
    ${AC_API_DEVKIT_DIR}/Support/Modules/GSRoot
    ${AC_API_DEVKIT_DIR}/Support/Modules
)

# Kaynak dosyalar
set(SOURCES
    ./Main.cpp
)

# Executable hedefi
add_executable(MainExample ${SOURCES})

# Link kütüphaneleri (Windows)
if(WIN32)
    target_link_libraries(MainExample
        "${AC_API_DEVKIT_DIR}/Support/Lib/ACAP_STAT.lib"
        "${AC_API_DEVKIT_DIR}/Support/Modules/GSRoot/Win/GSRoot.lib"
        kernel32.lib
        user32.lib
        gdi32.lib
        shell32.lib
        ole32.lib
        oleaut32.lib
        uuid.lib
        advapi32.lib
    )
endif()

# Compiler seçenekleri
if(MSVC)
    target_compile_options(MainExample PRIVATE /W3 /WX /wd4996 /Zc:wchar_t-)
endif()
