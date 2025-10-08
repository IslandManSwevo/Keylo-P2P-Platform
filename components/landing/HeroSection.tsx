'use client';

import GlassCard from '../ui/GlassCard';
import GluestackButton from '../ui/GluestackButton';

export default function HeroSection() {
  return (
    <div className="text-center space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent">
          Rent. Drive. Explore.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover the freedom of peer-to-peer car sharing with KeyLo. 
          Find the perfect vehicle for your next adventure.
        </p>
      </div>

      <GlassCard className="p-6 max-w-4xl mx-auto" blur="md" opacity={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <i className="ri-car-line text-white text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Wide Selection</h3>
            <p className="text-sm text-gray-600">Choose from thousands of vehicles in your area</p>
          </div>

          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <i className="ri-shield-check-line text-white text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Fully Insured</h3>
            <p className="text-sm text-gray-600">Comprehensive coverage for every trip</p>
          </div>

          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
              <i className="ri-time-line text-white text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">24/7 Support</h3>
            <p className="text-sm text-gray-600">Round-the-clock assistance when you need it</p>
          </div>
        </div>
      </GlassCard>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <GluestackButton size="lg" className="px-8">
          Start Renting
        </GluestackButton>
        <GluestackButton variant="outline" size="lg" className="px-8">
          List Your Car
        </GluestackButton>
      </div>
    </div>
  );
}