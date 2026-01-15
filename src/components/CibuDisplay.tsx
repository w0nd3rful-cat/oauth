import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export const CibuDisplay: React.FC = () => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center relative">
      {/* Main elegant display */}
      <div className="text-center animate-fade-in">
        <h1 className="text-7xl md:text-8xl font-light tracking-wider text-gray-800 select-none">
          cibu
        </h1>
      </div>

      {/* Logout button - subtle and minimal */}
      <button
        onClick={handleLogout}
        className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-sm font-light transition-colors duration-200"
      >
        Sign out
      </button>
    </div>
  );
};
