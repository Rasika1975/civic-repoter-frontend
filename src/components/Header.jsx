import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">CR</span>
            </div>
            <h1 className="text-xl font-bold">Civic Reporter</h1>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/report" className="hover:text-blue-200 transition-colors">
              Report Issue
            </Link>
            <Link to="/leaderboard" className="hover:text-blue-200 transition-colors">
              Leaderboard
            </Link>
            <Link to="/dashboard" className="hover:text-blue-200 transition-colors">
              Dashboard
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors">
              Login
            </button>
            <button className="md:hidden">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;