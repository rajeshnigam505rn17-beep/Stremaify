
import React, { useState } from 'react';
import SearchIcon from './icons/SearchIcon';
import BellIcon from './icons/BellIcon';
import { Page } from '../types';
import ImageWithLoader from './ImageWithLoader';

interface LoggedInHeaderProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

const LoggedInHeader: React.FC<LoggedInHeaderProps> = ({ onNavigate, onLogout }) => {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-brand-black bg-opacity-80 backdrop-blur-md p-4 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <h1 onClick={() => onNavigate('home')} className="text-2xl md:text-3xl font-bold text-brand-red cursor-pointer">STREAMIFY</h1>
          <nav className="hidden md:flex items-center space-x-4 text-gray-300">
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} className="hover:text-white transition">Home</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Series</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition">Movies</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition">My List</a>
          </nav>
        </div>
        <div className="flex items-center space-x-4 md:space-x-6">
          <button onClick={() => onNavigate('search')} className="text-white hover:text-gray-300">
            <SearchIcon className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button className="text-white hover:text-gray-300">
            <BellIcon className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <div className="relative">
            <button onClick={() => setProfileOpen(!profileOpen)} className="w-8 h-8 md:w-10 md:h-10 rounded-md overflow-hidden bg-brand-gray">
              <ImageWithLoader
                src="https://picsum.photos/id/237/100/100"
                alt="Profile"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full rounded-md"
                spinnerClassName="w-4 h-4"
              />
            </button>
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-brand-gray rounded-md shadow-lg py-1">
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('profile'); setProfileOpen(false); }} className="block px-4 py-2 text-sm text-gray-200 hover:bg-brand-black">Profile & Settings</a>
                <a href="#" onClick={(e) => e.preventDefault()} className="block px-4 py-2 text-sm text-gray-200 hover:bg-brand-black">Help</a>
                <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); setProfileOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-brand-black">Sign out</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default LoggedInHeader;
