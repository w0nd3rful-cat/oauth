import React from 'react';
import { useAuth } from './contexts/AuthContext';
import { LoginButton } from './components/LoginButton';
import { CibuDisplay } from './components/CibuDisplay';

function App() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-400 text-sm font-light tracking-wide">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {isAuthenticated ? (
        <CibuDisplay />
      ) : (
        <div className="min-h-screen flex items-center justify-center">
          <LoginButton />
        </div>
      )}
    </div>
  );
}

export default App;
