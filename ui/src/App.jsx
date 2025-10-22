// src/App.jsx
import React, { useState } from 'react';
import './App.css';
import toast, { Toaster } from 'react-hot-toast';

// Importing modular UI components for better structure and reusability
import WallPanel from './components/WallPanel';
import FastApiPanel from './components/FastApiPanel';
import SettingsPanel from './components/SettingsPanel';
import PreviewPanel from './components/PreviewPanel';

function App() {
  // -------------------- STATE MANAGEMENT --------------------
  // Parameters for wall creation (length, height, thickness)
  const [formParams, setFormParams] = useState({ length: 4000, height: 3000, thickness: 200 });
  
  // Stores wall data returned from the C++ backend (for rendering in PreviewPanel)
  const [renderedWall, setRenderedWall] = useState(null);
  
  // Controls UI loading states (disables buttons/spinners during async calls)
  const [isLoading, setIsLoading] = useState(false);

  // Input and response data for the FastAPI text-processing feature
  const [fastApiInput, setFastApiInput] = useState('');
  const [fastApiResponse, setFastApiResponse] = useState('');

  // Application-wide settings for backend endpoints and project name
  const [settings, setSettings] = useState({
    cppUrl: 'http://localhost:8001/createWall',         // C++ backend URL for geometry creation
    fastApiUrl: 'http://127.0.0.1:8000/process_text/',  // FastAPI backend URL for text processing
    documentTitle: 'MyProject.pln'                      // Default document/project title
  });

  // -------------------- HANDLERS --------------------

  /**
   * handleGeneratePreview()
   * Sends wall parameters (length, height, thickness) to the C++ backend
   * and receives a wall data object used for preview rendering.
   */
  const handleGeneratePreview = async () => {
    setIsLoading(true);         // Activate loading state
    setRenderedWall(null);      // Clear previous preview

    try {
      // Send POST request to C++ backend
      const response = await fetch(settings.cppUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formParams)
      });

      // Handle non-successful HTTP responses
      if (!response.ok) throw new Error('Backend response was not ok');

      // Parse and store the wall data from backend
      const confirmedWallData = await response.json();
      setRenderedWall(confirmedWallData);

      // Display success notification
      toast.success('Preview generated successfully!');
    } catch (error) {
      console.error("Error generating preview:", error);
      toast.error('Could not generate preview.');
    } finally {
      setIsLoading(false);  // Reset loading state
    }
  };

  /**
   * handleFastApiSubmit()
   * Submits text input to the FastAPI backend and displays the response.
   */
  const handleFastApiSubmit = async (e) => {
    e.preventDefault();          // Prevent form reload
    setIsLoading(true);          // Show loader
    setFastApiResponse('');      // Clear previous output

    try {
      // Send POST request to FastAPI server
      const response = await fetch(settings.fastApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_text: fastApiInput,
          document_title: settings.documentTitle
        })
      });

      // Parse JSON response and display it formatted
      const data = await response.json();
      setFastApiResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      // Display error message with possible server issue
      setFastApiResponse(`Error: ${error.message}\n\nIs the FastAPI server running?`);
    } finally {
      setIsLoading(false);
    }
  };

  // -------------------- RENDER SECTION --------------------
  return (
    <div className="app-container">
      {/* Global toast notification system */}
      <Toaster position="top-center" />

      {/* Main application header */}
      <h1 className="main-title">ArchiCAD 29 Web Add-On</h1>

      {/* Main layout grid: left = panels, right = preview */}
      <div className="main-grid">

        {/* Left side contains form panels */}
        <div className="left-panel">
          {/* Wall parameter input and preview generation */}
          <WallPanel
            formParams={formParams}
            setFormParams={setFormParams}
            generatePreview={handleGeneratePreview}
            isLoading={isLoading}
          />

          {/* Text-based processing panel connected to FastAPI */}
          <FastApiPanel
            fastApiInput={fastApiInput}
            setFastApiInput={setFastApiInput}
            handleSubmit={handleFastApiSubmit}
            fastApiResponse={fastApiResponse}
            isLoading={isLoading}
          />

          {/* Configuration panel for backend URLs and project title */}
          <SettingsPanel
            settings={settings}
            setSettings={setSettings}
          />
        </div>

        {/* Right side: visual wall rendering preview */}
        <PreviewPanel renderedWall={renderedWall} />
      </div>
    </div>
  );
}

export default App;
