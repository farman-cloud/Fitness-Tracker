import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md rounded-b-lg mb-8">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Use Link component for client-side navigation */}
        <Link to="/" className="font-bold text-xl lg:text-2xl rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-300">
          🏋️ Fitness Tracker
        </Link>
        <div className="space-x-4">
          {/* We'll add conditional logic for Logout later */}
          <Link
            to="/login"
            className="px-3 py-2 rounded hover:bg-blue-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-3 py-2 bg-white text-blue-600 font-semibold rounded hover:bg-gray-200 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
