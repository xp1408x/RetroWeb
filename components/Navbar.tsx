import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-background border-b-2 border-primary-500 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-primary-400 text-2xl font-pixel hover:text-secondary-400 transition-colors duration-300">
          Retro Streamers
        </Link>
        <div className="hidden md:flex space-x-8">
          <Link to="/" className="text-text hover:text-secondary-400 transition-colors duration-300 text-lg font-pixel">
            Home
          </Link>
          <Link to="/schedule" className="text-text hover:text-secondary-400 transition-colors duration-300 text-lg font-pixel">
            Schedule
          </Link>
          <Link to="/polls" className="text-text hover:text-secondary-400 transition-colors duration-300 text-lg font-pixel">
            Polls
          </Link>
          <Link to="/about" className="text-text hover:text-secondary-400 transition-colors duration-300 text-lg font-pixel">
            About Us
          </Link>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-text focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              )}
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-background pb-4">
          <Link to="/" className="block px-4 py-2 text-text hover:bg-primary-700 hover:text-secondary-400 font-pixel transition-colors duration-300" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/schedule" className="block px-4 py-2 text-text hover:bg-primary-700 hover:text-secondary-400 font-pixel transition-colors duration-300" onClick={() => setIsOpen(false)}>
            Schedule
          </Link>
          <Link to="/polls" className="block px-4 py-2 text-text hover:bg-primary-700 hover:text-secondary-400 font-pixel transition-colors duration-300" onClick={() => setIsOpen(false)}>
            Polls
          </Link>
          <Link to="/about" className="block px-4 py-2 text-text hover:bg-primary-700 hover:text-secondary-400 font-pixel transition-colors duration-300" onClick={() => setIsOpen(false)}>
            About Us
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;