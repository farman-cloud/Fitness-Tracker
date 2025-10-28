import React from 'react'; // Or import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client';
// Correct path for index.css (assuming it's in the same src directory)
import './index.css';
// Correct path for AppRoutes (assuming it's in src/config/)
import AppRouters from './config/AppRoutes.jsx';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Get the root element
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

// Render the app
root.render(
  // <React.StrictMode> // Temporarily comment out StrictMode if it causes issues
    <BrowserRouter> {/* BrowserRouter should be the outermost router component */}
      <AppRouters />
      <Toaster /* Keep your Toaster config here */
        position="top-right"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 3000,
          style: { fontSize: '14px' },
        }}
      />
    </BrowserRouter>
  // </React.StrictMode>
);