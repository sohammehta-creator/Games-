
import React from 'react';
import { SatelliteIcon, SunIcon, MoonIcon, UserCircleIcon } from './Icons';

interface HeaderProps {
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, setIsDarkMode }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <SatelliteIcon className="h-8 w-8 text-indigo-500" />
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
          IoT Fleet Tracker
        </h1>
      </div>
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800"
        >
          {isDarkMode ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
        </button>
        <UserCircleIcon className="h-8 w-8 text-gray-500 dark:text-gray-400" />
      </div>
    </header>
  );
};

export default Header;
