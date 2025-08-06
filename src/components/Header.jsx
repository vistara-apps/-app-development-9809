import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useUser } from '../context/UserContext';
import { BarChart3, LogOut } from 'lucide-react';

const Header = () => {
  const { user, setUser } = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('startup-catalyst-user');
    setUser(null);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="container">
        <div className="flex items-center justify-between p-4">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-blue-600">
            <BarChart3 size={32} />
            Startup Catalyst
          </Link>
          
          <nav className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
            >
              Dashboard
            </Link>
            <Link
              to="/startups"
              className={`nav-link ${isActive('/startups') ? 'active' : ''}`}
            >
              Startups
            </Link>
            {user?.role === 'investor' && (
              <Link
                to="/portfolio"
                className={`nav-link ${isActive('/portfolio') ? 'active' : ''}`}
              >
                Portfolio
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-4">
            <ConnectButton />
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                {user?.name} ({user?.role})
              </span>
              <button
                onClick={handleLogout}
                className="btn btn-outline"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;