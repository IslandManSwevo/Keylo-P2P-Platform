
'use client';

import { useState } from 'react';
import WelcomeCarousel from './WelcomeCarousel';
import RoleSelection from './RoleSelection';
import PermissionRequest from './PermissionRequest';
import OnboardingComplete from './OnboardingComplete';

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState<'renter' | 'owner' | null>(null);
  const [permissions, setPermissions] = useState({
    location: false,
    notifications: false
  });

  const steps = [
    'welcome',
    'role',
    'permissions',
    'complete'
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSkip = () => {
    setCurrentStep(steps.length - 1);
  };

  const handleRoleSelect = (role: 'renter' | 'owner') => {
    setSelectedRole(role);
    handleNext();
  };

  const handlePermissionUpdate = (type: 'location' | 'notifications', granted: boolean) => {
    setPermissions(prev => ({
      ...prev,
      [type]: granted
    }));
  };

  const renderStep = () => {
    switch (steps[currentStep]) {
      case 'welcome':
        return <WelcomeCarousel onNext={handleNext} onSkip={handleSkip} />;
      case 'role':
        return <RoleSelection onRoleSelect={handleRoleSelect} onSkip={handleSkip} />;
      case 'permissions':
        return (
          <PermissionRequest
            selectedRole={selectedRole}
            onNext={handleNext}
            onSkip={handleSkip}
            onPermissionUpdate={handlePermissionUpdate}
          />
        );
      case 'complete':
        return <OnboardingComplete selectedRole={selectedRole} permissions={permissions} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {/* Progress indicator */}
        {currentStep < steps.length - 1 && (
          <div className="pt-8 px-6">
            <div className="flex justify-center space-x-2">
              {steps.slice(0, -1).map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index <= currentStep ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Step content */}
        <div className="flex-1">
          {renderStep()}
        </div>
      </div>
    </div>
  );
}
