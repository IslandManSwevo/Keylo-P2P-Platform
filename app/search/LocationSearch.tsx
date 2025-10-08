
'use client';

import { useState } from 'react';

interface LocationSearchProps {
  selectedLocation: string;
  selectedIsland: string;
  onLocationChange: (location: string) => void;
  onIslandChange: (island: string) => void;
}

export default function LocationSearch({ 
  selectedLocation, 
  selectedIsland, 
  onLocationChange, 
  onIslandChange 
}: LocationSearchProps) {
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
  const [showIslandDropdown, setShowIslandDropdown] = useState(false);

  const locationSuggestions = [
    'Honolulu Airport',
    'Waikiki Beach',
    'Pearl Harbor',
    'Diamond Head',
    'Hanauma Bay',
    'Kailua Beach',
    'Lanikai Beach',
    'Makapuu Lighthouse'
  ];

  const islands = [
    'New Providence',
    'Grand Bahama',
    'Abaco',
    'Eleuthera',
    'Exuma',
    'Andros',
    'Cat Island',
    'Long Island',
    'Bimini',
    'Paradise Island'
  ];

  return (
    <div className="space-y-4">
      {/* Location Search */}
      <div className="relative">
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <i className="ri-map-pin-line mr-2"></i>
            Pickup Location
          </label>
          <input
            type="text"
            value={selectedLocation}
            onChange={(e) => onLocationChange(e.target.value)}
            onFocus={() => setShowLocationSuggestions(true)}
            placeholder="Search for location..."
            className="w-full px-4 py-3 bg-gray-50/80 rounded-xl border-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
        
        {showLocationSuggestions && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-white/20 z-10">
            {locationSuggestions.map((location) => (
              <button
                key={location}
                onClick={() => {
                  onLocationChange(location);
                  setShowLocationSuggestions(false);
                }}
                className="w-full px-4 py-3 text-left hover:bg-gray-50/80 first:rounded-t-xl last:rounded-b-xl transition-colors"
              >
                <i className="ri-map-pin-line mr-3 text-gray-400"></i>
                {location}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Island Selection */}
      <div className="relative">
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <i className="ri-earth-line mr-2"></i>
            Island
          </label>
          <button
            onClick={() => setShowIslandDropdown(!showIslandDropdown)}
            className="w-full px-4 py-3 bg-gray-50/80 rounded-xl border-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 flex items-center justify-between"
          >
            <span className={selectedIsland ? 'text-gray-900' : 'text-gray-500'}>
              {selectedIsland || 'Select island...'}
            </span>
            <i className={`ri-arrow-down-s-line transition-transform ${showIslandDropdown ? 'rotate-180' : ''}`}></i>
          </button>
        </div>
        
        {showIslandDropdown && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-white/20 z-10">
            {islands.map((island) => (
              <button
                key={island}
                onClick={() => {
                  onIslandChange(island);
                  setShowIslandDropdown(false);
                }}
                className="w-full px-4 py-3 text-left hover:bg-gray-50/80 first:rounded-t-xl last:rounded-b-xl transition-colors"
              >
                <i className="ri-earth-line mr-3 text-gray-400"></i>
                {island}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
