import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useUser } from '../contexts/UserContext';
import { Rocket, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const { user, logout, isLoggedIn } = useUser();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Rocket className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">Startup Catalyst</span>
            </Link>
          </div>

          {isLoggedIn && (
            <div className="flex items-center space-x-8">
              <Link
                to="/startups"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/startups')
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Startups
              </Link>
              
              {user?.role === 'investor' && (
                <Link
                  to="/portfolio"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/portfolio')
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Portfolio
                </Link>
              )}
            </div>
          )}

          <div className="flex items-center space-x-4">
            <ConnectButton />
            
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-gray-400" />
                  <span className="text-sm text-gray-700">{user?.name}</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {user?.role}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link
                to="/onboarding"
                className="btn-primary"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;