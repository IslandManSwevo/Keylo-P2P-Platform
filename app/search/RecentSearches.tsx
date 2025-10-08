
'use client';

interface RecentSearchesProps {
  onSearchSelect: (search: any) => void;
}

export default function RecentSearches({ onSearchSelect }: RecentSearchesProps) {
  const recentSearches = [
    {
      id: 1,
      location: 'Waikiki Beach',
      island: 'Oahu',
      dates: 'Dec 15-18',
      vehicleType: 'Car',
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      location: 'Honolulu Airport',
      island: 'Oahu',
      dates: 'Dec 20-25',
      vehicleType: 'Scooter',
      timestamp: '1 day ago'
    },
    {
      id: 3,
      location: 'Haleakala National Park',
      island: 'Maui',
      dates: 'Dec 22-24',
      vehicleType: 'Bike',
      timestamp: '3 days ago'
    }
  ];

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-700">
          <i className="ri-time-line mr-2"></i>
          Recent Searches
        </h3>
        <button className="text-xs text-blue-600 hover:text-blue-700">
          Clear all
        </button>
      </div>
      
      <div className="space-y-3">
        {recentSearches.map((search) => (
          <button
            key={search.id}
            onClick={() => onSearchSelect(search)}
            className="w-full p-3 bg-gray-50/80 rounded-xl hover:bg-gray-100/80 transition-colors text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <i className="ri-map-pin-line text-gray-400 text-sm"></i>
                  <span className="font-medium text-gray-800 text-sm">{search.location}</span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs text-gray-500">{search.island}</span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>
                    <i className="ri-calendar-line mr-1"></i>
                    {search.dates}
                  </span>
                  <span>
                    <i className="ri-car-line mr-1"></i>
                    {search.vehicleType}
                  </span>
                </div>
              </div>
              <div className="text-xs text-gray-400">
                {search.timestamp}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
