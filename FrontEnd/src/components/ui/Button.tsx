import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  as?: React.ElementType;
  to?: string;
  href?: string;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  as: Component = 'button',
  ...props
}: ButtonProps) {
  const baseClasses =
    'relative overflow-hidden inline-flex items-center justify-center font-bold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer group';

  const variantClasses = {
    primary:
      'btn-sheen bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 text-white shadow-[0_10px_26px_rgba(79,70,229,0.32)] hover:shadow-[0_14px_34px_rgba(20,184,166,0.42)] focus:ring-indigo-500',
    secondary:
      'glass-card border border-indigo-200/80 dark:border-white/20 text-gray-900 dark:text-white hover:border-indigo-500/60 shadow-sm focus:ring-indigo-400',
    accent:
      'btn-sheen bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-[0_10px_24px_rgba(20,184,166,0.32)] hover:shadow-[0_14px_32px_rgba(20,184,166,0.45)] focus:ring-teal-500',
    ghost:
      'bg-transparent hover:bg-indigo-50 dark:hover:bg-slate-800/60 text-indigo-600 dark:text-teal-400 border border-indigo-200 dark:border-slate-700 focus:ring-indigo-500'
  };

  const sizeClasses = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base'
  };

  const MotionComponent = motion(Component as React.ElementType);

  return (
    <MotionComponent
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}
