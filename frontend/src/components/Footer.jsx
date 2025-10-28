import React from 'react';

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

export default Footer;
