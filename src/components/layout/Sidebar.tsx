
import React from 'react';
import { Home, Users, Heart, Calendar, Settings, LogOut, Plus } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/', icon: Home, label: 'Tableau de bord' },
    { path: '/patients', icon: Heart, label: 'Patients' },
    { path: '/owners', icon: Users, label: 'Propriétaires' },
    { path: '/appointments', icon: Calendar, label: 'Rendez-vous' },
    { path: '/settings', icon: Settings, label: 'Paramètres' },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out flex-shrink-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center relative">
                <span className="text-white font-bold text-lg">+</span>
                <div className="absolute -top-1 -right-1 text-lg">🐾</div>
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Clinique</h2>
                <p className="text-sm text-gray-600">VetoCare</p>
              </div>
            </div>
          </div>
          
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`
                        flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200
                        ${isActive 
                          ? 'bg-teal-50 text-teal-700' 
                          : 'text-gray-700 hover:bg-gray-50'
                        }
                      `}
                      onClick={onClose}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            
            <div className="mt-6">
              <Link
                to="/appointments/new"
                className="flex items-center space-x-3 px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors duration-200"
                onClick={onClose}
              >
                <Plus size={20} />
                <span className="font-medium">Nouveau RDV</span>
              </Link>
            </div>
          </nav>
          
          <div className="p-4 border-t border-gray-200">
            {user && (
              <div className="mb-3 text-sm text-gray-600">
                <p className="font-medium">{user.prenom} {user.nom}</p>
                <p className="text-xs capitalize">{user.role}</p>
              </div>
            )}
            <button 
              onClick={logout}
              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg w-full transition-colors duration-200"
            >
              <LogOut size={20} />
              <span className="font-medium">Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
