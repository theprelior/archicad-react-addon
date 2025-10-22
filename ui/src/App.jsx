// src/App.jsx
import React, { useState } from 'react';
import './App.css';
import toast, { Toaster } from 'react-hot-toast';

import WallPanel from './components/WallPanel';
import FastApiPanel from './components/FastApiPanel';
import SettingsPanel from './components/SettingsPanel';
import PreviewPanel from './components/PreviewPanel';

function App() {
  const [formParams, setFormParams] = useState({ length: 4000, height: 3000, thickness: 200 });
  const [renderedWall, setRenderedWall] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [fastApiInput, setFastApiInput] = useState('');
  const [fastApiResponse, setFastApiResponse] = useState('');

  const [settings, setSettings] = useState({
    cppUrl: 'http://localhost:8001/createWall',
    fastApiUrl: 'http://127.0.0.1:8000/process_text/',
    documentTitle: 'MyProject.pln'
  });

  const handleGeneratePreview = async () => {
    setIsLoading(true);
    setRenderedWall(null);

    try {
      const response = await fetch(settings.cppUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formParams)
      });

      if (!response.ok) throw new Error('Backend response was not ok');

      const confirmedWallData = await response.json();
      setRenderedWall(confirmedWallData);
      toast.success('Preview generated successfully!');
    } catch (error) {
      console.error("Error generating preview:", error);
      toast.error('Could not generate preview.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFastApiSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFastApiResponse('');

    try {
      const response = await fetch(settings.fastApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_text: fastApiInput, document_title: settings.documentTitle })
      });
      const data = await response.json();
      setFastApiResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      setFastApiResponse(`Error: ${error.message}\n\nIs the FastAPI server running?`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Toaster position="top-center" />
      <h1 className="main-title">ArchiCAD 29 Web Add-On</h1>

      <div className="main-grid">
        <div className="left-panel">
          <WallPanel
            formParams={formParams}
            setFormParams={setFormParams}
            generatePreview={handleGeneratePreview}
            isLoading={isLoading}
          />
          <FastApiPanel
            fastApiInput={fastApiInput}
            setFastApiInput={setFastApiInput}
            handleSubmit={handleFastApiSubmit}
            fastApiResponse={fastApiResponse}
            isLoading={isLoading}
          />
          <SettingsPanel settings={settings} setSettings={setSettings} />
        </div>

        <PreviewPanel renderedWall={renderedWall} />
      </div>
    </div>
  );
}

export default App;
