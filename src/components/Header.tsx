import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useUser } from '../contexts/UserContext';
import { TrendingUp, User, LogOut } from 'lucide-react';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useUser();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">Startup Catalyst</span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center space-x-8">
            <Link 
              to="/startups" 
              className={`${isActive('/startups') ? 'text-primary-600' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
            >
              Browse Startups
            </Link>
            
            {isAuthenticated && user?.role === 'investor' && (
              <Link 
                to="/portfolio" 
                className={`${isActive('/portfolio') ? 'text-primary-600' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
              >
                Portfolio
              </Link>
            )}
            
            {isAuthenticated && (
              <Link 
                to="/dashboard" 
                className={`${isActive('/dashboard') ? 'text-primary-600' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
              >
                Dashboard
              </Link>
            )}
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <ConnectButton />
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">{user?.name}</span>
                  <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                    {user?.subscription_tier}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link to="/onboarding" className="btn-primary">
                Get Started
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;