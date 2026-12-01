import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import faviconUrl from '../img/fondos/favicon.ico';
import App from './App.jsx';
import './styles.css';

document.querySelector('#favicon').href = faviconUrl;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
