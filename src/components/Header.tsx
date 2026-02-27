import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black bg-opacity-90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center space-x-8">
          <h1 className="text-red-600 text-3xl font-bold">NETFLIX</h1>
          <nav className="hidden md:flex space-x-6">
            <button className="text-white hover:text-gray-300 transition-colors bg-transparent border-none cursor-pointer">Home</button>
            <button className="text-white hover:text-gray-300 transition-colors bg-transparent border-none cursor-pointer">TV Shows</button>
            <button className="text-white hover:text-gray-300 transition-colors bg-transparent border-none cursor-pointer">Movies</button>
            <button className="text-white hover:text-gray-300 transition-colors bg-transparent border-none cursor-pointer">New & Popular</button>
            <button className="text-white hover:text-gray-300 transition-colors bg-transparent border-none cursor-pointer">My List</button>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="bg-gray-700 bg-opacity-50 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <button className="text-white hover:text-gray-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
