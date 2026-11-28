import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  const baseClasses =
    'glass-card rounded-3xl transition-all duration-300';
  const hoverClasses = hover
    ? 'hover:border-indigo-400/60 dark:hover:border-indigo-400/50 hover:shadow-[0_20px_45px_-12px_rgba(79,70,229,0.22)] dark:hover:shadow-[0_20px_50px_-12px_rgba(99,102,241,0.3)]'
    : '';

  return (
    <motion.div
      whileHover={hover ? { y: -5 } : {}}
      transition={{ duration: 0.25 }}
      className={`${baseClasses} ${hoverClasses} ${className}`}
    >
      {children}
    </motion.div>
  );
}
