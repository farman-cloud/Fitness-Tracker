import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

function Navbar() {
  const { authToken, user, isLoading, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md font-sans">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold hover:text-blue-200 transition duration-300">
          🏋️ Fitness Tracker
        </Link>

        <div className="space-x-4 flex items-center">
          {!isLoading && (
            <>
              {authToken && user ? ( // Check for both token AND user data
                // --- Logged In User ---
                <>
                  {/* Display Username */}
                  <span className="text-sm font-medium mr-2">
                    Welcome, {user?.displayName || 'User'}!
                  </span>
                  <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
                  >
                    Logout
                  </button>
                </>
              ) : (
                // --- Logged Out User ---
                <>
                  <Link
                    to="/login"
                    className="hover:text-blue-200 transition duration-300 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-md text-sm font-medium transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
                  >
                    Register
                  </Link>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;