import React from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const FarmOSSidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { 
      name: 'Dashboard', 
      icon: '📊', 
      path: '/dashboard' 
    },
    { 
      name: 'Farms', 
      icon: '🏠', 
      path: '/farms' 
    },
    { 
      name: 'Crops & Fields', 
      icon: '🌱', 
      path: '/crops-fields' 
    },
    { 
      name: 'Livestock', 
      icon: '🐄', 
      path: '/livestock' 
    },
    { 
      name: 'Equipment', 
      icon: '🚜', 
      path: '/equipment' 
    },
    { 
      name: 'Labor & Resources', 
      icon: '👨‍🌾', 
      path: '/labor-resources' 
    },
    { 
      name: 'Sales & Revenue', 
      icon: '💰', 
      path: '/sales-revenue' 
    },
    { 
      name: 'IoT Devices', 
      icon: '📱', 
      path: '/iot-devices' 
    },
    { 
      name: 'Irrigation', 
      icon: '💧', 
      path: '/irrigation' 
    },
    { 
      name: 'Weather', 
      icon: '☀️', 
      path: '/weather' 
    },
    { 
      name: 'Reports & Analytics', 
      icon: '📈', 
      path: '/reports-analytics' 
    },
    { 
      name: 'Tasks & Alerts', 
      icon: '🔔', 
      path: '/tasks-alerts' 
    },
    { 
      name: 'Settings', 
      icon: '⚙️', 
      path: '/settings' 
    }
  ];

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="min-h-screen bg-green-900 text-white w-64 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-green-700 flex-shrink-0">
        <Link to="/dashboard" className="block hover:opacity-80 transition-opacity">
          <h1 className="text-2xl font-bold text-white">FarmOS</h1>
          <p className="text-green-200 text-sm mt-1">Smart Farm Management</p>
        </Link>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 group ${
                  isActive(item.path)
                    ? 'bg-green-700 text-white border-l-4 border-green-400 shadow-lg'
                    : 'text-green-100 hover:bg-green-800 hover:text-white hover:border-l-4 hover:border-green-500'
                }`}
              >
                <span className="text-lg transform group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="font-medium">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer/User Info (Optional) */}
      <div className="p-4 border-t border-green-700 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold">U</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">User Account</p>
            <p className="text-xs text-green-300 truncate">Farm Manager</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FarmOSSidebar;