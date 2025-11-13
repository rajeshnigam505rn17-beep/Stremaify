
import React from 'react';
import { Page } from '../types';
import HomeIcon from './icons/HomeIcon';
import SearchIcon from './icons/SearchIcon';
import DownloadIcon from './icons/DownloadIcon';
import UserIcon from './icons/UserIcon';

interface BottomNavProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const BottomNav: React.FC<BottomNavProps> = ({ onNavigate, currentPage }) => {
  const navItems = [
    { page: 'home', label: 'Home', icon: HomeIcon },
    { page: 'search', label: 'Search', icon: SearchIcon },
    { page: 'downloads', label: 'Downloads', icon: DownloadIcon },
    { page: 'profile', label: 'Profile', icon: UserIcon },
  ] as const;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-black bg-opacity-90 backdrop-blur-sm border-t border-brand-gray z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <button
            key={item.page}
            onClick={() => onNavigate(item.page)}
            className={`flex flex-col items-center justify-center space-y-1 w-full transition-colors duration-200 ${
              currentPage === item.page ? 'text-brand-red' : 'text-gray-400 hover:text-white'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-xs">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
