
'use client';

import { ReactNode } from 'react';

interface GluestackButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function GluestackButton({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  onClick,
  className = '',
  type = 'button'
}: GluestackButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl backdrop-blur-sm transform hover:scale-105 active:scale-95';
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg hover:shadow-xl border border-blue-400/30 hover:from-blue-600 hover:to-blue-700',
    secondary: 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg hover:shadow-xl border border-purple-400/30 hover:from-purple-600 hover:to-purple-700',
    outline: 'bg-white/20 backdrop-blur-md border-2 border-blue-500/50 text-blue-600 hover:bg-blue-500 hover:text-white shadow-md hover:shadow-lg hover:border-blue-500',
    ghost: 'bg-white/10 backdrop-blur-sm text-blue-600 hover:bg-white/20 border border-white/20 hover:border-blue-500/30'
  };

  const sizes = {
    sm: 'px-4 py-2.5 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
