import React from 'react';
import { Link } from 'react-router-dom'; // Use Link for navigation buttons

function HomePage() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Fitness Tracker!</h1>
      <p className="text-lg text-gray-600 mb-6">
        Your personal companion to log workouts, track progress, and achieve your fitness goals.
      </p>
      <div className="flex justify-center space-x-4">
        <Link
          to="/register" // Navigate to the register route
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
        >
          Get Started
        </Link>
        {/* Placeholder for a "Learn More" action if needed */}
        {/* <button className="...">Learn More</button> */}
      </div>

      {/* Placeholder for future content sections */}
      <div className="mt-12 grid md:grid-cols-3 gap-8 text-left">
        <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-2xl font-semibold mb-3 text-gray-700">Log Workouts</h2>
          <p className="text-gray-600">Easily record your exercises, sets, reps, and weights.</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-2xl font-semibold mb-3 text-gray-700">Track Progress</h2>
          <p className="text-gray-600">Visualize your improvements over time (coming soon!).</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-2xl font-semibold mb-3 text-gray-700">Set Goals</h2>
          <p className="text-gray-600">Define your fitness objectives and stay motivated.</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;