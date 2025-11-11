import React from 'react';
import './Pages.css';

function About() {
  return (
    <div className="page-container">
      <div className="page-content">
        <h1>About Us</h1>
        <p>Learn more about our application and its features.</p>
        <div className="card">
          <h2>About This App</h2>
          <p>
            This React application demonstrates how to implement a dark/light mode toggle
            using React Context API and localStorage for persistence.
          </p>
          <p>
            The theme preference is saved in your browser, so your choice will be
            remembered when you return.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;