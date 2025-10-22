// src/components/PreviewPanel.jsx
import React from 'react';
import Wall3D from './Wall3D';

export default function PreviewPanel({ renderedWall }) {
  return (
    <div className="right-panel">
      {renderedWall ? (
        <div className="results-box">
          <h4>3D Preview</h4>
          <Wall3D
            width={renderedWall.length}
            height={renderedWall.height}
            thickness={renderedWall.thickness}
          />
          <ul>
            <li><strong>GUID:</strong> {renderedWall.guid}</li>
            <li><strong>Height:</strong> {renderedWall.height / 1000} m</li>
          </ul>
        </div>
      ) : (
        <div className="placeholder">
          <p>🧱 Generate a wall to preview it here</p>
        </div>
      )}
    </div>
  );
}
