
'use client';

import { useState } from 'react';
import GlassCard from '../../components/ui/GlassCard';
import GluestackButton from '../../components/ui/GluestackButton';

interface PermissionRequestProps {
  selectedRole: 'renter' | 'owner' | null;
  onNext: () => void;
  onSkip: () => void;
  onPermissionUpdate: (type: 'location' | 'notifications', granted: boolean) => void;
}

export default function PermissionRequest({ 
  selectedRole, 
  onNext, 
  onSkip, 
  onPermissionUpdate 
}: PermissionRequestProps) {
  const [permissions, setPermissions] = useState({
    location: false,
    notifications: false
  });

  const handleLocationPermission = async () => {
    try {
      const result = await navigator.geolocation.getCurrentPosition(
        () => {
          setPermissions(prev => ({ ...prev, location: true }));
          onPermissionUpdate('location', true);
        },
        () => {
          setPermissions(prev => ({ ...prev, location: false }));
          onPermissionUpdate('location', false);
        }
      );
    } catch (error) {
      console.log('Location permission denied');
      onPermissionUpdate('location', false);
    }
  };

  const handleNotificationPermission = async () => {
    try {
      const permission = await Notification.requestPermission();
      const granted = permission === 'granted';
      setPermissions(prev => ({ ...prev, notifications: granted }));
      onPermissionUpdate('notifications', granted);
    } catch (error) {
      console.log('Notification permission denied');
      onPermissionUpdate('notifications', false);
    }
  };

  const permissionItems = [
    {
      id: 'location',
      title: 'Location Access',
      description: selectedRole === 'renter' 
        ? 'Find cars near you and navigate to pickup locations'
        : 'Help renters find your car and set pickup locations',
      icon: 'ri-map-pin-line',
      gradient: 'from-blue-500 to-blue-600',
      granted: permissions.location,
      handler: handleLocationPermission,
      image: "https://readdy.ai/api/search-image?query=GPS%20location%20pin%20with%20car%20icon%2C%20navigation%20concept%2C%203D%20illustration%2C%20blue%20color%20scheme%2C%20minimalist%20design%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20soft%20shadows&width=80&height=80&seq=keylo-location&orientation=squarish"
    },
    {
      id: 'notifications',
      title: 'Push Notifications',
      description: selectedRole === 'renter'
        ? 'Get booking confirmations and trip reminders'
        : 'Receive rental requests and payment notifications',
      icon: 'ri-notification-line',
      gradient: 'from-purple-500 to-purple-600',
      granted: permissions.notifications,
      handler: handleNotificationPermission,
      image: "https://readdy.ai/api/search-image?query=Notification%20bell%20icon%20with%20message%20badge%2C%20communication%20concept%2C%203D%20illustration%2C%20purple%20color%20scheme%2C%20minimalist%20design%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20soft%20shadows&width=80&height=80&seq=keylo-notifications&orientation=squarish"
    }
  ];

  const allPermissionsGranted = permissions.location && permissions.notifications;

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-12">
      <div className="max-w-md mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">
            Enable Key Features
          </h1>
          <p className="text-gray-600">
            These permissions help us provide you with the best experience
          </p>
        </div>

        <div className="space-y-4">
          {permissionItems.map((item) => (
            <GlassCard
              key={item.id}
              className="p-6"
              blur="md"
              opacity={0.1}
            >
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    {item.granted ? (
                      <div className="flex items-center space-x-2 text-green-600">
                        <i className="ri-check-line"></i>
                        <span className="text-sm font-medium">Enabled</span>
                      </div>
                    ) : (
                      <GluestackButton
                        size="sm"
                        onClick={item.handler}
                        className="px-4"
                      >
                        Enable
                      </GluestackButton>
                    )}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="space-y-4">
          <GluestackButton
            fullWidth
            onClick={onNext}
            disabled={!allPermissionsGranted}
            className={!allPermissionsGranted ? 'opacity-50' : ''}
          >
            {allPermissionsGranted ? 'Continue' : 'Enable All Permissions'}
          </GluestackButton>

          <div className="text-center">
            <button
              onClick={onSkip}
              className="text-gray-500 hover:text-gray-700 transition-colors text-sm"
            >
              Skip for now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
