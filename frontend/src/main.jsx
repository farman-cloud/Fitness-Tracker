import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppRouters from './config/AppRoutes.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import './index.css';
import { Toaster } from 'react-hot-toast';


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      {/* AuthProvider wraps the part of the app that needs auth state */}
      <AuthProvider>
        <AppRouters /> {/* Main application routes */}
        <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={8}
          toastOptions={{
            duration: 3000,
            style: { fontSize: '14px' },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);