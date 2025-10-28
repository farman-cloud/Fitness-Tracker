import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-8">
        {/* Outlet renders the matched child route's component */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;

