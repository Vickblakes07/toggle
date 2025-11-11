import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
      </div>
      <button className="theme-toggle-btn" onClick={toggleTheme}>
      {theme === 'light' ? ' Dark' : ' Light'} Mode
     </button>
    </nav>
  );
};

export default Navbar;
