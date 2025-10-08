
'use client';

interface VehicleTypeFilterProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
}

export default function VehicleTypeFilter({ selectedType, onTypeChange }: VehicleTypeFilterProps) {
  const vehicleTypes = [
    { id: 'all', name: 'All', icon: 'ri-dashboard-line' },
    { id: 'car', name: 'Cars', icon: 'ri-car-line' },
    { id: 'scooter', name: 'Scooters', icon: 'ri-motorbike-line' },
    { id: 'bike', name: 'Bikes', icon: 'ri-bike-line' },
    { id: 'boat', name: 'Boats', icon: 'ri-ship-line' }
  ];

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        <i className="ri-car-line mr-2"></i>
        Vehicle Type
      </label>
      
      <div className="grid grid-cols-5 gap-2">
        {vehicleTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => onTypeChange(type.id)}
            className={`p-3 rounded-xl border-2 transition-all duration-200 ${
              selectedType === type.id
                ? 'border-blue-500 bg-blue-50/80 text-blue-600'
                : 'border-gray-200 bg-gray-50/80 text-gray-600 hover:border-gray-300'
            }`}
          >
            <div className="flex flex-col items-center space-y-1">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className={`${type.icon} text-xl`}></i>
              </div>
              <span className="text-xs font-medium">{type.name}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
