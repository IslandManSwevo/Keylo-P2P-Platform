
'use client';

import { useState } from 'react';
import GlassCard from '../../components/ui/GlassCard';
import GluestackButton from '../../components/ui/GluestackButton';
import KeyLoLogo from '../../components/KeyLoLogo';

interface WelcomeCarouselProps {
  onNext: () => void;
  onSkip: () => void;
}

export default function WelcomeCarousel({ onNext, onSkip }: WelcomeCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Welcome to KeyLo",
      description: "Your peer-to-peer car sharing platform for seamless rentals",
      image: "https://readdy.ai/api/search-image?query=Modern%20car%20sharing%20app%20interface%20with%20smartphone%20and%20luxury%20car%2C%20clean%20minimal%20design%2C%20bright%20colors%2C%20professional%20photography%2C%20high%20quality%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20soft%20lighting&width=300&height=300&seq=keylo-welcome-1&orientation=squarish",
      icon: "ri-car-line"
    },
    {
      title: "Find Your Perfect Ride",
      description: "Browse thousands of vehicles available in your area",
      image: "https://readdy.ai/api/search-image?query=Diverse%20collection%20of%20cars%20including%20luxury%20sedan%2C%20SUV%2C%20and%20compact%20car%2C%20realistic%203D%20rendering%2C%20professional%20automotive%20photography%2C%20clean%20white%20background%2C%20centered%20composition%2C%20soft%20studio%20lighting%2C%20high%20detail%20quality&width=300&height=300&seq=keylo-welcome-2&orientation=squarish",
      icon: "ri-search-line"
    },
    {
      title: "Safe & Secure",
      description: "All trips are fully insured with 24/7 customer support",
      image: "https://readdy.ai/api/search-image?query=Shield%20protection%20symbol%20with%20car%20silhouette%2C%20security%20concept%2C%20professional%203D%20illustration%2C%20blue%20and%20white%20color%20scheme%2C%20minimalist%20design%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20soft%20shadows&width=300&height=300&seq=keylo-welcome-3&orientation=squarish",
      icon: "ri-shield-check-line"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onNext();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-12">
      <div className="text-center mb-8">
        <KeyLoLogo />
      </div>

      <GlassCard className="max-w-md mx-auto p-8 text-center" blur="lg" opacity={0.15}>
        <div className="space-y-6">
          <div className="w-32 h-32 mx-auto rounded-3xl overflow-hidden">
            <img 
              src={slides[currentSlide].image} 
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-gray-800">
              {slides[currentSlide].title}
            </h1>
            <p className="text-gray-600 leading-relaxed">
              {slides[currentSlide].description}
            </p>
          </div>

          <div className="flex justify-center space-x-2 py-4">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-blue-500 w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <div className="flex justify-between items-center pt-4">
            <button
              onClick={onSkip}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              Skip
            </button>

            <div className="flex space-x-3">
              {currentSlide > 0 && (
                <GluestackButton
                  variant="ghost"
                  size="sm"
                  onClick={prevSlide}
                >
                  <i className="ri-arrow-left-line mr-1"></i>
                  Back
                </GluestackButton>
              )}
              <GluestackButton
                size="sm"
                onClick={nextSlide}
                className="px-6"
              >
                {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
                {currentSlide < slides.length - 1 && (
                  <i className="ri-arrow-right-line ml-1"></i>
                )}
              </GluestackButton>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
