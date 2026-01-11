import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Api from './services/api';

// If a token exists from a previous login, ensure the shared Api client has the auth header.
const token = localStorage.getItem('token');
if (token) {
  Api.defaults.headers.common.authorization = `Bearer ${token}`;
}

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Root element not found');
const root = createRoot(rootEl);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);