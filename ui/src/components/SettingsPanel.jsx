// src/components/SettingsPanel.jsx
import React from 'react';

export default function SettingsPanel({ settings, setSettings }) {
  return (
    <div className="panel settings-panel">
      <h2>⚙️ Settings</h2>

      <label>C++ Server URL</label>
      <input
        type="text"
        value={settings.cppUrl}
        onChange={(e) => setSettings({ ...settings, cppUrl: e.target.value })}
      />

      <label>FastAPI Server URL</label>
      <input
        type="text"
        value={settings.fastApiUrl}
        onChange={(e) => setSettings({ ...settings, fastApiUrl: e.target.value })}
      />

      <label>ArchiCAD Document Title</label>
      <input
        type="text"
        value={settings.documentTitle}
        onChange={(e) => setSettings({ ...settings, documentTitle: e.target.value })}
      />
    </div>
  );
}
