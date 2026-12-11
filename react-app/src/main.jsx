import React from 'react';
import { createRoot } from 'react-dom/client';
import './react.css';
import App from './App.jsx';

// Strictly disable right-click context menu, text selection, and dragging
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('selectstart', (e) => {
  if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
    e.preventDefault();
  }
});
document.addEventListener('dragstart', (e) => e.preventDefault());

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
