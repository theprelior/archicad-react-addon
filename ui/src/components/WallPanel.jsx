// src/components/WallPanel.jsx
import React from 'react';
import toast from 'react-hot-toast';

export default function WallPanel({ formParams, setFormParams, generatePreview, isLoading }) {
  return (
    <div className="panel">
      <h2>1. Define Wall Properties</h2>
      <div className="property-grid">
        <label>Length (mm):</label>
        <input
          type="range"
          min="1000"
          max="10000"
          value={formParams.length}
          onChange={(e) => setFormParams({ ...formParams, length: parseInt(e.target.value) })}
          disabled={isLoading}
        />
        <span>{formParams.length}</span>

        <label>Height (mm):</label>
        <input
          type="range"
          min="500"
          max="5000"
          value={formParams.height}
          onChange={(e) => setFormParams({ ...formParams, height: parseInt(e.target.value) })}
          disabled={isLoading}
        />
        <span>{formParams.height}</span>
      </div>

      

      <button onClick={generatePreview} disabled={isLoading}>
        {isLoading ? 'Generating...' : 'Generate & Preview Wall'}
      </button>
    </div>
  );
}
