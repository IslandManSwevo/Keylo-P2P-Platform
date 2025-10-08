
'use client';

import { useState } from 'react';
import Link from 'next/link';
import KeyLoLogo from '../components/KeyLoLogo';
import HeroSection from '../components/landing/HeroSection';
import LoginForm from '../components/auth/LoginForm';
import GluestackButton from '../components/ui/GluestackButton';

export default function Home() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex items-center justify-between p-6 md:px-12">
          <KeyLoLogo />
          <div className="flex items-center space-x-4">
            {!showLogin && (
              <>
                <Link href="/onboarding">
                  <GluestackButton
                    variant="ghost"
                  >
                    Get Started
                  </GluestackButton>
                </Link>
                <Link href="/search">
                  <GluestackButton
                    variant="ghost"
                  >
                    Search
                  </GluestackButton>
                </Link>
                <GluestackButton
                  variant="ghost"
                  onClick={() => setShowLogin(true)}
                >
                  Sign In
                </GluestackButton>
              </>
            )}
            {showLogin && (
              <GluestackButton
                variant="ghost"
                onClick={() => setShowLogin(false)}
              >
                <i className="ri-arrow-left-line mr-2"></i>
                Back
              </GluestackButton>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main className="container mx-auto px-6 md:px-12 py-12">
          {!showLogin ? (
            <HeroSection />
          ) : (
            <div className="max-w-md mx-auto pt-12">
              <LoginForm />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center py-8 text-gray-500 text-sm">
          <p>&copy; 2024 KeyLo. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
