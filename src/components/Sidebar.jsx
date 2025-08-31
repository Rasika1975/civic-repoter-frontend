import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ userRole = 'citizen' }) => {
  const location = useLocation();
  
  const menuItems = {
    citizen: [
      { path: '/dashboard', label: 'Dashboard', icon: '📊' },
      { path: '/report', label: 'Report Issue', icon: '📝' },
      { path: '/my-reports', label: 'My Reports', icon: '📋' },
      { path: '/leaderboard', label: 'Leaderboard', icon: '🏆' },
    ],
    worker: [
      { path: '/worker-dashboard', label: 'Dashboard', icon: '📊' },
      { path: '/assigned-reports', label: 'Assigned Reports', icon: '📋' },
      { path: '/work-history', label: 'Work History', icon: '📚' },
      { path: '/leaderboard', label: 'Leaderboard', icon: '🏆' },
    ],
    champion: [
      { path: '/champion-dashboard', label: 'Dashboard', icon: '📊' },
      { path: '/verify-reports', label: 'Verify Reports', icon: '✅' },
      { path: '/analytics', label: 'Analytics', icon: '📈' },
      { path: '/leaderboard', label: 'Leaderboard', icon: '🏆' },
    ],
    admin: [
      { path: '/admin-dashboard', label: 'Dashboard', icon: '📊' },
      { path: '/manage-users', label: 'Manage Users', icon: '👥' },
      { path: '/system-analytics', label: 'System Analytics', icon: '📈' },
      { path: '/settings', label: 'Settings', icon: '⚙️' },
    ]
  };

  const currentMenu = menuItems[userRole] || menuItems.citizen;

  return (
    <aside className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-300 uppercase tracking-wider">
          {userRole} Portal
        </h2>
      </div>
      
      <nav className="space-y-2">
        {currentMenu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              location.pathname === item.path
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      
      <div className="mt-8 pt-8 border-t border-gray-700">
        <div className="flex items-center space-x-3 px-4 py-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-sm font-bold">U</span>
          </div>
          <div>
            <p className="font-medium">User Name</p>
            <p className="text-sm text-gray-400 capitalize">{userRole}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
