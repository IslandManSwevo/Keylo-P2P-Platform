'use client';

import { useState } from 'react';
import GluestackInput from '../ui/GluestackInput';
import GluestackButton from '../ui/GluestackButton';
import GlassCard from '../ui/GlassCard';
import SignUpForm from './SignUpForm';

export default function LoginForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
    
    console.log('Login attempt:', formData);
    setIsLoading(false);
  };

  const handleGoogleLogin = () => {
    console.log('Google login clicked');
  };

  if (isSignUp) {
    return <SignUpForm />;
  }

  return (
    <GlassCard className="p-8 w-full max-w-md mx-auto" blur="lg" opacity={0.15}>
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-600">Sign in to your KeyLo account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleInputChange}
              leftIcon={<i className="ri-lock-line"></i>}
              required
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="rounded border-gray-300" />
              <span className="text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-blue-500 hover:text-blue-600">
              Forgot password?
            </a>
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
                Signing in...
              </>
            ) : (
              'Sign In'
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
          onClick={handleGoogleLogin}
          className="border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          <i className="ri-google-line mr-2"></i>
          Sign in with Google
        </GluestackButton>

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <button 
            onClick={() => setIsSignUp(true)}
            className="text-blue-500 hover:text-blue-600 font-medium"
          >
            Sign up
          </button>
        </p>
      </div>
    </GlassCard>
  );
}