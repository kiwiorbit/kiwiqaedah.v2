import React from 'react';

interface HeaderProps {
  onLogoClick: () => void;
  onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick, onOpenSettings }) => {
  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-10 border-b border-slate-200">
      <div className="max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <button onClick={onLogoClick} className="flex items-center space-x-3 group" aria-label="Go to home screen">
          <i className="fas fa-kiwi-bird text-3xl text-green-600 group-hover:text-green-800 transition-colors"></i>
          <h1 className="text-2xl font-extrabold text-green-800 tracking-tight group-hover:text-green-900 transition-colors">
            Kiwi Qaedah
          </h1>
        </button>
        <button 
          onClick={onOpenSettings} 
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-200 transition-colors" 
          aria-label="Open settings"
        >
          <i className="fas fa-cog text-2xl text-slate-500 group-hover:text-slate-800 transition-colors"></i>
        </button>
      </div>
    </header>
  );
};

export default Header;