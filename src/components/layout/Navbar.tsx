
import React from 'react';
import { Menu, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface NavbarProps {
  onToggleSidebar: () => void;
}

const Navbar = ({ onToggleSidebar }: NavbarProps) => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-4 py-3 flex-shrink-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-md hover:bg-gray-100 lg:hidden"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center relative">
              <span className="text-white font-bold text-lg">+</span>
              <div className="absolute -top-1 -right-1 text-xs">🐾</div>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">Clinique VetoCare</h1>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {user && (
            <button
              onClick={logout}
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut size={16} />
              <span>Déconnexion</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
