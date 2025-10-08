
'use client';

import { useState } from 'react';
import Link from 'next/link';

interface SearchHeaderProps {
  onToggleMap: () => void;
  showMapView: boolean;
}

export default function SearchHeader({ onToggleMap, showMapView }: SearchHeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-white/20">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center justify-center w-10 h-10">
            <i className="ri-arrow-left-line text-xl text-gray-700"></i>
          </Link>
          
          <h1 className="text-lg font-semibold text-gray-800">Search</h1>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={onToggleMap}
              className="flex items-center justify-center w-10 h-10 !rounded-button bg-gray-100/80 backdrop-blur-sm"
            >
              <i className={`ri-${showMapView ? 'list' : 'map'}-line text-xl text-gray-700`}></i>
            </button>
            
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="flex items-center justify-center w-10 h-10 !rounded-button bg-gray-100/80 backdrop-blur-sm relative"
            >
              <i className="ri-notification-line text-xl text-gray-700"></i>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            
            <Link href="/profile" className="flex items-center justify-center w-10 h-10">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                <i className="ri-user-line text-sm text-white"></i>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {showNotifications && (
        <div className="fixed top-16 right-4 z-50 w-80 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Notifications</h3>
            <button 
              onClick={() => setShowNotifications(false)}
              className="flex items-center justify-center w-8 h-8 !rounded-button bg-gray-100"
            >
              <i className="ri-close-line text-gray-600"></i>
            </button>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-xl">
              <p className="text-sm font-medium text-blue-800">New vehicle available</p>
              <p className="text-xs text-blue-600 mt-1">Tesla Model 3 in Honolulu</p>
            </div>
            <div className="p-3 bg-green-50 rounded-xl">
              <p className="text-sm font-medium text-green-800">Booking confirmed</p>
              <p className="text-xs text-green-600 mt-1">Your rental starts tomorrow</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-xl">
              <p className="text-sm font-medium text-orange-800">Price drop alert</p>
              <p className="text-xs text-orange-600 mt-1">BMW i8 now $200/day</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
