
import React from 'react';

interface HeaderProps {
  onNavigateToLogin: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigateToLogin }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-black bg-opacity-70 backdrop-blur-md p-4 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold text-brand-red cursor-pointer">STREAMIFY</h1>
        <nav className="hidden md:flex items-center space-x-6 text-gray-300">
          <a href="#" className="hover:text-white transition">Home</a>
          <a href="#" className="hover:text-white transition">Movies</a>
          <a href="#" className="hover:text-white transition">Series</a>
          <a href="#" className="hover:text-white transition">Pricing</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button onClick={onNavigateToLogin} className="text-white hover:text-gray-300 transition">Login</button>
          <button onClick={onNavigateToLogin} className="bg-brand-red text-white px-4 py-2 rounded hover:bg-red-700 transition">Sign Up</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
