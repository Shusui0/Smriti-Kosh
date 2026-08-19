import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Inert entry point - not mounted in Vite production build
export function renderSpecialApp(elementId = 'root') {
  const rootElem = document.getElementById(elementId);
  if (rootElem) {
    ReactDOM.createRoot(rootElem).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
}
