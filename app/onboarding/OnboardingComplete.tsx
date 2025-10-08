
'use client';

import Link from 'next/link';
import GlassCard from '../../components/ui/GlassCard';
import GluestackButton from '../../components/ui/GluestackButton';
import KeyLoLogo from '../../components/KeyLoLogo';

interface OnboardingCompleteProps {
  selectedRole: 'renter' | 'owner' | null;
  permissions: {
    location: boolean;
    notifications: boolean;
  };
}

export default function OnboardingComplete({ selectedRole, permissions }: OnboardingCompleteProps) {
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-12">
      <div className="max-w-md mx-auto space-y-8">
        <div className="text-center mb-8">
          <KeyLoLogo />
        </div>

        <GlassCard className="p-8 text-center" blur="lg" opacity={0.15}>
          <div className="space-y-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center">
              <i className="ri-check-line text-white text-4xl"></i>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-gray-800">
                You're All Set!
              </h1>
              <p className="text-gray-600">
                Welcome to KeyLo! You're ready to start your car sharing journey.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
              <h3 className="font-semibold text-gray-800">Your Setup:</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span>Role:</span>
                  <span className="font-medium">
                    {selectedRole === 'renter' ? 'Car Renter' : 
                     selectedRole === 'owner' ? 'Car Owner' : 'Not Selected'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Location:</span>
                  <span className={`font-medium ${permissions.location ? 'text-green-600' : 'text-gray-500'}`}>
                    {permissions.location ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Notifications:</span>
                  <span className={`font-medium ${permissions.notifications ? 'text-green-600' : 'text-gray-500'}`}>
                    {permissions.notifications ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Link href="/">
                <GluestackButton fullWidth className="mb-3">
                  Start Exploring
                </GluestackButton>
              </Link>
              
              {selectedRole === 'renter' && (
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-2">Next steps:</p>
                  <p className="text-sm text-gray-700">Browse available cars in your area</p>
                </div>
              )}
              
              {selectedRole === 'owner' && (
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-2">Next steps:</p>
                  <p className="text-sm text-gray-700">List your first car and start earning</p>
                </div>
              )}
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
