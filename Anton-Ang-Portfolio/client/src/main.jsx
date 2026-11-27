import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Mount the single-page application into the root element from index.html.
const applicationRoot = createRoot(document.getElementById('root'));

applicationRoot.render(
  <StrictMode>
    <App />
  </StrictMode>
);