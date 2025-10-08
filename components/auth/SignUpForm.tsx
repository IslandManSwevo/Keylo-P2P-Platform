'use client';

import { useState } from 'react';
import GluestackInput from '../ui/GluestackInput';
import GluestackButton from '../ui/GluestackButton';
import GlassCard from '../ui/GlassCard';

export default function SignUpForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Sign up attempt:', formData);
    setIsLoading(false);
  };

  const handleGoogleSignUp = () => {
    console.log('Google sign up clicked');
  };

  return (
    <GlassCard className="p-8 w-full max-w-md mx-auto" blur="lg" opacity={0.15}>
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-800">Join KeyLo</h2>
          <p className="text-gray-600">Create your account to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <GluestackInput
              type="text"
              name="firstName"
              placeholder="First name"
              value={formData.firstName}
              onChange={handleInputChange}
              leftIcon={<i className="ri-user-line"></i>}
              required
            />
            <GluestackInput
              type="text"
              name="lastName"
              placeholder="Last name"
              value={formData.lastName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <GluestackInput
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange}
              leftIcon={<i className="ri-mail-line"></i>}
              required
            />
          </div>

          <div>
            <GluestackInput
              type="password"
              name="password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleInputChange}
              leftIcon={<i className="ri-lock-line"></i>}
              required
            />
          </div>

          <div>
            <GluestackInput
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              leftIcon={<i className="ri-lock-line"></i>}
              required
            />
          </div>

          <div className="flex items-start space-x-2">
            <input type="checkbox" className="rounded border-gray-300 mt-1" required />
            <span className="text-sm text-gray-600">
              I agree to the{' '}
              <a href="#" className="text-blue-500 hover:text-blue-600">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="text-blue-500 hover:text-blue-600">Privacy Policy</a>
            </span>
          </div>

          <GluestackButton
            type="submit"
            fullWidth
            disabled={isLoading}
            className="mt-6"
          >
            {isLoading ? (
              <>
                <i className="ri-loader-4-line animate-spin mr-2"></i>
                Creating account...
              </>
            ) : (
              'Create Account'
            )}
          </GluestackButton>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <GluestackButton
          variant="outline"
          fullWidth
          onClick={handleGoogleSignUp}
          className="border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          <i className="ri-google-line mr-2"></i>
          Sign up with Google
        </GluestackButton>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <a href="#" className="text-blue-500 hover:text-blue-600 font-medium">
            Sign in
          </a>
        </p>
      </div>
    </GlassCard>
  );
}