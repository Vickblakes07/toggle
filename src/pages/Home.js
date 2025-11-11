import React from 'react';
import './Pages.css';

function Home() {
  return (
    <div className="page-container">
      <div className="page-content">
        <h1>Welcome Home</h1>
        <p>This is the home page with dark/light mode support.</p>
        <div className="card">
          <h2>Features</h2>
          <ul>
            <li>Dark/Light mode toggle</li>
            <li>Persistent theme selection</li>
            <li>Smooth transitions</li>
            <li>Responsive design</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;