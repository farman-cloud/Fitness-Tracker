import React from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import HomePage from '../pages/HomePage.jsx';
import Login from '../components/Login.jsx';
import Register from '../components/Register.jsx';

function AppRouters() {
  return (
    <Routes>
      {/* Routes that use the main Layout (Navbar/Footer are INSIDE MainLayout) */}
      <Route path="/" element={<MainLayout />}>
        {/* Render HomePage when path is exactly "/" */}
        <Route index element={<HomePage />} />
        {/* Add other main app pages nested here later */}
      </Route>

      {/* Login/Register routes (currently outside the main Layout) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Optional: Add a catch-all route for 404 Not Found */}
      {/* <Route path="*" element={<div>Page Not Found</div>} /> */}
    </Routes>
  );
}

export default AppRouters;