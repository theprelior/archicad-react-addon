// src/components/FastApiPanel.jsx
import React from 'react';

export default function FastApiPanel({ fastApiInput, setFastApiInput, handleSubmit, fastApiResponse, isLoading }) {
  return (
    <div className="panel">
      <h2>2. Test FastAPI Service</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={fastApiInput}
          onChange={(e) => setFastApiInput(e.target.value)}
          placeholder="Enter text to send"
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading}>
          Send to FastAPI
        </button>
      </form>
      {fastApiResponse && (
        <div className="results-box">
          <h4>FastAPI Raw JSON Response:</h4>
          <pre>{fastApiResponse}</pre>
        </div>
      )}
    </div>
  );
}
