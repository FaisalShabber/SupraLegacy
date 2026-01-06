
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-600 flex items-center justify-center transform skew-x-12">
               <span className="text-white font-bold transform -skew-x-12">S</span>
            </div>
            <span className="font-brand text-2xl font-bold tracking-tighter uppercase italic">
              Supra<span className="text-red-600">Legacy</span>
            </span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-300 hover:text-red-500 transition-colors text-sm uppercase tracking-widest font-semibold">Home</a>
            <a href="#studio" className="text-gray-300 hover:text-red-500 transition-colors text-sm uppercase tracking-widest font-semibold">Studio</a>
            <a href="#specs" className="text-gray-300 hover:text-red-500 transition-colors text-sm uppercase tracking-widest font-semibold">Specs</a>
            {/* Add more links if needed */}
          </nav>

          <div className="flex items-center">
            <a 
              href="#studio" 
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-sm font-brand text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
            >
              Generate
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
