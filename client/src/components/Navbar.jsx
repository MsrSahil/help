import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

// Using NavLink for single-page app navigation and active link styling.
// Note: For this to work, the <Navbar> component must be rendered inside
// the <BrowserRouter> component in your main App.jsx or index.jsx file.

const Navbar = () => {
  // This state controls the visibility of the mobile menu dropdown
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Style for the active NavLink in a professional theme
  const activeLinkStyle = {
    color: '#FFFFFF', // Simple white for the active link
    fontWeight: '600', // semi-bold
  };

  // A reusable component for the navigation links to keep the code DRY (Don't Repeat Yourself)
  const NavLinks = ({ className }) => (
    <div className={className}>
      <NavLink 
        to="/" 
        style={({ isActive }) => isActive ? activeLinkStyle : undefined}
        className="py-2 px-3 rounded-md text-gray-300 hover:text-white transition-colors duration-300 text-lg font-medium"
        onClick={() => setIsMenuOpen(false)} // Close menu on click (for mobile)
      >
        Home
      </NavLink>
      <NavLink 
        to="/amazon" 
        style={({ isActive }) => isActive ? activeLinkStyle : undefined}
        className="py-2 px-3 rounded-md text-gray-300 hover:text-white transition-colors duration-300 text-lg font-medium"
        onClick={() => setIsMenuOpen(false)}
      >
        Amazon
      </NavLink>
      <NavLink 
        to="/blinkit" 
        style={({ isActive }) => isActive ? activeLinkStyle : undefined}
        className="py-2 px-3 rounded-md text-gray-300 hover:text-white transition-colors duration-300 text-lg font-medium"
        onClick={() => setIsMenuOpen(false)}
      >
        Blinkit
      </NavLink>
      <NavLink 
        to="/urban" 
        style={({ isActive }) => isActive ? activeLinkStyle : undefined}
        className="py-2 px-3 rounded-md text-gray-300 hover:text-white transition-colors duration-300 text-lg font-medium"
        onClick={() => setIsMenuOpen(false)}
      >
        Urban
      </NavLink>
    </div>
  );

  const MenuIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
    </svg>
  );

  const CloseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
  );


  return (
    <nav className="bg-gray-800 text-gray-300 border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Text Logo */}
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-3xl font-bold text-white tracking-wider">
              Architect
            </NavLink>
          </div>

          {/* --- DESKTOP MENU --- */}
          {/* "hidden" makes it invisible on mobile. "md:block" makes it visible on screens 768px and wider. */}
          <div className="hidden md:block">
            <NavLinks className="flex items-baseline space-x-4" />
          </div>

          {/* --- MOBILE MENU BUTTON (Hamburger Icon) --- */}
          {/* "md:hidden" makes this button disappear on screens 768px and wider. */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)} // Toggles the menu's open/closed state
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {/* Conditionally render the Close or Menu icon based on the state */}
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>

        </div>
      </div>

      {/* --- MOBILE MENU DROPDOWN --- */}
      {/* This entire block is only rendered if "isMenuOpen" is true. "md:hidden" ensures it never appears on desktop. */}
      {isMenuOpen && (
        <div className="md:hidden">
          <NavLinks className="px-2 pt-2 pb-3 space-y-2 sm:px-3 flex flex-col" />
        </div>
      )}
    </nav>
  );
};

export default Navbar;

