

```markdown
# ArchiCAD 29 Web Add-On

## 🧭 Goal
Build a modular **web UI plugin** for ArchiCAD 29 that connects a **React frontend**, a **C++ backend add-on**, and a **FastAPI microservice**.

### Components
- **Frontend:** React (UI for interacting with wall parameters, preview, and FastAPI)
- **Backend (Mock):** C++ ArchiCAD Add-On – acts as a local TCP server that listens for requests on a specific port
- **Local Service:** FastAPI – handles text-based operations (e.g., simple NLP or metadata processing)

---

## 📁 Folder Structure

```

/ui               → React frontend
/fastapi          → FastAPI backend
/cpp-addon        → C++ ArchiCAD mock add-on
/tests            → Unit tests (FastAPI + React)

````

---

## ⚙️ Frontend Setup

```bash
cd ui
npm install
npm start
````

This will launch the React app (default port `http://localhost:5173/`).

---

## 🧱 C++ Add-On Build Instructions

### 1. Prerequisites

Ensure you have the following installed:

* **CMake ≥ 3.12**
* **Visual Studio 2022 (x64)** with C++ Desktop Development tools
* **Windows 10/11** (64-bit)
* **Git (optional)** if using submodules for `vendor/` includes

---

### 2. Folder Structure (cpp-addon)

```
/cpp-addon
│
├── CMakeLists.txt
├── Server.cpp
├── FakeArchicadAPI.cpp
├── vendor/
│   └── (header dependencies)
└── build/
```

---

### 3. Build Steps

```bash
cd cpp-addon

# Generate Visual Studio solution files
cmake -S . -B build -G "Visual Studio 17 2022" -A x64  

# Build the Release version
cmake --build build --config Release
```

After successful compilation, the output binary will appear here:

```
/cpp-addon/build/Release/addon.exe
```

---

## ▶️ Running the C++ Add-On

### Option 1 — Run from Terminal

```bash
cd cpp-addon/build/Release
addon.exe
```

The console will show something like:

```
[INFO] ArchiCAD Add-On server started.
Listening on port 8001...
```

This mock add-on acts as a **simple HTTP or TCP server** that listens for requests from the React app (for example, at `http://localhost:8001/createWall`).

---

### Option 2 — Integrate with Frontend (React)

Once the C++ executable is running and listening on port **8001**,
the React UI (`App.jsx`) will send a POST request to it when generating previews:

```js
const response = await fetch('http://localhost:8001/createWall', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formParams)
});
```

If the add-on responds correctly, the frontend will display a success toast and render the received wall data.

---

## ⚡ FastAPI Local Service

This is a lightweight example FastAPI backend to process text input from the UI.

### Run FastAPI server:

```bash
cd fastapi
uvicorn main:app --reload --port 8000
```

Expected endpoint (as defined in React):

```
POST http://127.0.0.1:8000/process_text/
```

---

## 🧪 Running Frontend Tests

Unit tests are located in the `/ui` directory and use **Jest** + **React Testing Library**.

To run all tests:

```bash
cd ui
npm test
```

Example test file: `App.test.jsx`

```js
test('updates wall length input', () => {
  render(<App />);
  const lengthInput = screen.getByLabelText(/Length/i);
  fireEvent.change(lengthInput, { target: { value: 5000 } });
  expect(lengthInput.value).toBe("5000");
});
```

---

## 🧩 Communication Overview

| Component  | Role                    | Port | Description                            |
| ---------- | ----------------------- | ---- | -------------------------------------- |
| React UI   | Frontend                | 3000 | Web interface for wall configuration   |
| C++ Add-On | Backend (mock ArchiCAD) | 8001 | Handles wall geometry preview requests |
| FastAPI    | Local microservice      | 8000 | Processes text or metadata input       |

---

## 🏁 Summary

To start the full system:

1. **Run the C++ Add-On**

   ```bash
   cd cpp-addon/build/Release
   addon.exe
   ```

2. **Run the FastAPI service**

   ```bash
   cd fastapi
   uvicorn main:app --reload --port 8000
   ```

3. **Start the React frontend**

   ```bash
   cd ui
   npm start
   ```

Your system is now fully connected and ready to use 🚀

---

**Author:** Tolunay "ThePrelior" Akkoyun
**Project:** ArchiCAD 29 Web Add-On
**License:** MIT

```

---


