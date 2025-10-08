
'use client';

import { useState } from 'react';
import Link from 'next/link';
import SearchHeader from './SearchHeader';
import LocationSearch from './LocationSearch';
import DatePicker from './DatePicker';
import VehicleTypeFilter from './VehicleTypeFilter';
import PriceRangeSlider from './PriceRangeSlider';
import RecentSearches from './RecentSearches';
import PopularDestinations from './PopularDestinations';
import MapView from './MapView';
import GluestackButton from '../../components/ui/GluestackButton';

export default function SearchScreen() {
  const [showMapView, setShowMapView] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedIsland, setSelectedIsland] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [selectedVehicleType, setSelectedVehicleType] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 500]);

  const handleSearch = () => {
    // Navigate to search results
    console.log('Search params:', {
      location: selectedLocation,
      island: selectedIsland,
      pickup: pickupDate,
      return: returnDate,
      vehicleType: selectedVehicleType,
      priceRange
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50">
      <SearchHeader onToggleMap={() => setShowMapView(!showMapView)} showMapView={showMapView} />
      
      <div className="pb-20">
        {showMapView ? (
          <MapView 
            onLocationSelect={setSelectedLocation}
            onVehicleSelect={(vehicleId) => console.log('Vehicle selected:', vehicleId)}
          />
        ) : (
          <div className="px-4 pt-20 space-y-6">
            <LocationSearch 
              selectedLocation={selectedLocation}
              selectedIsland={selectedIsland}
              onLocationChange={setSelectedLocation}
              onIslandChange={setSelectedIsland}
            />
            
            <DatePicker 
              pickupDate={pickupDate}
              returnDate={returnDate}
              onPickupChange={setPickupDate}
              onReturnChange={setReturnDate}
            />
            
            <VehicleTypeFilter 
              selectedType={selectedVehicleType}
              onTypeChange={setSelectedVehicleType}
            />
            
            <PriceRangeSlider 
              range={priceRange}
              onRangeChange={setPriceRange}
            />
            
            <GluestackButton 
              fullWidth
              onClick={handleSearch}
              className="py-4 text-lg font-semibold"
            >
              Search Vehicles
            </GluestackButton>
            
            <RecentSearches onSearchSelect={(search) => console.log('Recent search:', search)} />
            
            <PopularDestinations onDestinationSelect={setSelectedLocation} />
          </div>
        )}
      </div>
    </div>
  );
}
