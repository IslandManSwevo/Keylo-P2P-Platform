
'use client';

interface MapViewProps {
  onLocationSelect: (location: string) => void;
  onVehicleSelect: (vehicleId: string) => void;
}

export default function MapView({ onLocationSelect, onVehicleSelect }: MapViewProps) {
  const vehicleMarkers = [
    {
      id: 'v1',
      name: 'Tesla Model 3',
      type: 'Car',
      price: '$89/day',
      location: 'Waikiki Beach',
      lat: 21.2766,
      lng: -157.8282,
      available: true
    },
    {
      id: 'v2',
      name: 'Honda Scooter',
      type: 'Scooter',
      price: '$45/day',
      location: 'Diamond Head',
      lat: 21.2629,
      lng: -157.8046,
      available: true
    },
    {
      id: 'v3',
      name: 'Mountain Bike',
      type: 'Bike',
      price: '$25/day',
      location: 'Kailua Beach',
      lat: 21.3985,
      lng: -157.7296,
      available: false
    },
    {
      id: 'v4',
      name: 'Catamaran',
      type: 'Boat',
      price: '$299/day',
      location: 'Honolulu Harbor',
      lat: 21.3071,
      lng: -157.8634,
      available: true
    }
  ];

  return (
    <div className="relative h-screen pt-16">
      {/* Google Maps Embed */}
      <div className="w-full h-full">
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d236834.5389296297!2d-157.98634!3d21.3762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c006de729c3b5a9%3A0x1e7de9b1e1a1ec3a!2sHonolulu%2C%20HI!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
        ></iframe>
      </div>

      {/* Vehicle Markers Overlay */}
      <div className="absolute inset-0 pt-16 pointer-events-none">
        {vehicleMarkers.map((vehicle) => (
          <div
            key={vehicle.id}
            className="absolute pointer-events-auto"
            style={{
              top: `${Math.random() * 60 + 20}%`,
              left: `${Math.random() * 60 + 20}%`
            }}
          >
            <button
              onClick={() => onVehicleSelect(vehicle.id)}
              className={`relative flex items-center space-x-2 px-3 py-2 rounded-full shadow-lg backdrop-blur-md border border-white/20 transition-all hover:scale-105 ${
                vehicle.available
                  ? 'bg-white/90 text-gray-800'
                  : 'bg-gray-500/90 text-white'
              }`}
            >
              <div className={`w-3 h-3 rounded-full ${
                vehicle.available ? 'bg-green-500' : 'bg-red-500'
              }`}></div>
              <span className="text-sm font-medium">{vehicle.price}</span>
            </button>
            
            {/* Vehicle info popup */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-white/95 backdrop-blur-md rounded-xl p-3 shadow-xl border border-white/20 min-w-48 opacity-0 hover:opacity-100 transition-opacity">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center">
                  <i className={`ri-${vehicle.type.toLowerCase()}-line text-white`}></i>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">{vehicle.name}</h4>
                  <p className="text-xs text-gray-600">{vehicle.location}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-600">{vehicle.price}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  vehicle.available
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {vehicle.available ? 'Available' : 'Booked'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-24 right-4 flex flex-col space-y-2">
        <button className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-white/20 flex items-center justify-center">
          <i className="ri-add-line text-xl text-gray-700"></i>
        </button>
        <button className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-white/20 flex items-center justify-center">
          <i className="ri-subtract-line text-xl text-gray-700"></i>
        </button>
        <button className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-white/20 flex items-center justify-center">
          <i className="ri-navigation-line text-xl text-gray-700"></i>
        </button>
      </div>
    </div>
  );
}
