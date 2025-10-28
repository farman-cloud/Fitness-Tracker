import React, { useState } from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar /> 
      <HomePage /> 
      <Footer />
    </div>
  );
}

// --- Layout Components ---
function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md rounded-b-lg">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <a href="/" className="font-bold text-xl lg:text-2xl rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-300">
          🏋️ Fitness Tracker
        </a>
        <div className="space-x-4">
          {/* We'll add Login/Register/Logout links here later */}
          <a 
            href="#login" 
            className="px-3 py-2 rounded hover:bg-blue-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Login
          </a>
          <a 
            href="#register" 
            className="px-3 py-2 bg-white text-blue-600 font-semibold rounded hover:bg-gray-200 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Register
          </a>
        </div>
      </div>
    </nav>
  );
}

// Simple Footer Component
function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12 rounded-t-lg">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {currentYear} Fitness Tracker. All rights reserved.</p>
        <p className="mt-2 text-sm text-gray-400">Built with React & Spring Boot</p>
      </div>
    </footer>
  );
}

// --- Page Component ---

// Simple HomePage Component
function HomePage() {
  return (
    <main className="container mx-auto px-6 py-12">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Fitness Tracker!</h1>
        <p className="text-lg text-gray-600 mb-6">
          Your personal companion to log workouts, track progress, and achieve your fitness goals.
        </p>
        <div className="flex justify-center space-x-4">
          <button 
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
            onClick={() => alert('Navigate to Register page (implement later)')} // Placeholder action
          >
            Get Started
          </button>
          <button 
            className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow hover:bg-gray-300 transition duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75"
            onClick={() => alert('Show features (implement later)')} // Placeholder action
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Placeholder for future content sections */}
      <div className="mt-12 grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-3">Log Workouts</h2>
          <p className="text-gray-600">Easily record your exercises, sets, reps, and weights.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-3">Track Progress</h2>
          <p className="text-gray-600">Visualize your improvements over time (coming soon!).</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-3">Set Goals</h2>
          <p className="text-gray-600">Define your fitness objectives and stay motivated.</p>
        </div>
      </div>
    </main>
  );
}

export default App;
