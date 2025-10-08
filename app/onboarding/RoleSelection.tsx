
'use client';

import GlassCard from '../../components/ui/GlassCard';
import GluestackButton from '../../components/ui/GluestackButton';

interface RoleSelectionProps {
  onRoleSelect: (role: 'renter' | 'owner') => void;
  onSkip: () => void;
}

export default function RoleSelection({ onRoleSelect, onSkip }: RoleSelectionProps) {
  const roles = [
    {
      id: 'renter',
      title: 'I want to rent cars',
      description: 'Find and book vehicles for your trips',
      features: [
        'Browse available cars nearby',
        'Instant booking & payment',
        'GPS navigation & support',
        'Insurance coverage included'
      ],
      image: "https://readdy.ai/api/search-image?query=Happy%20person%20with%20car%20keys%2C%20renting%20car%20concept%2C%20professional%20photography%2C%20modern%20car%20in%20background%2C%20bright%20natural%20lighting%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20realistic%20style&width=200&height=200&seq=keylo-renter&orientation=squarish",
      icon: 'ri-key-line',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      id: 'owner',
      title: 'I want to rent out my car',
      description: 'Earn money by sharing your vehicle',
      features: [
        'List your car in minutes',
        'Set your own pricing',
        'Flexible availability',
        'Earn passive income'
      ],
      image: "https://readdy.ai/api/search-image?query=Car%20owner%20with%20modern%20vehicle%2C%20professional%20business%20portrait%2C%20car%20sharing%20entrepreneur%2C%20bright%20natural%20lighting%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20realistic%20photography&width=200&height=200&seq=keylo-owner&orientation=squarish",
      icon: 'ri-car-line',
      gradient: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-12">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">
            How do you want to use KeyLo?
          </h1>
          <p className="text-gray-600">
            Choose your primary role to get personalized features
          </p>
        </div>

        <div className="grid gap-6">
          {roles.map((role) => (
            <GlassCard
              key={role.id}
              className="p-6 cursor-pointer hover:scale-105 transition-transform duration-300"
              blur="md"
              opacity={0.1}
              onClick={() => onRoleSelect(role.id as 'renter' | 'owner')}
            >
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                  <img 
                    src={role.image} 
                    alt={role.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">
                      {role.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {role.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {role.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <i className="ri-check-line text-green-500 text-sm"></i>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${role.gradient} flex items-center justify-center`}>
                  <i className={`${role.icon} text-white text-lg`}></i>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={onSkip}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            I'll decide later
          </button>
        </div>
      </div>
    </div>
  );
}
