/**
 * Navbar Component
 * 
 * Displays navigation bar with user info and logout functionality
 * Shows different navigation options based on user role
 */

import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { userProfile, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-blue-600">
                🎓 Hostel Gate Pass
              </h1>
            </div>
          </div>

          {/* User Info and Logout */}
          <div className="flex items-center space-x-4">
            {userProfile && (
              <>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {userProfile.name}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {userProfile.role}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn-danger text-sm"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;