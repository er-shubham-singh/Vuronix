import React from 'react';
import { motion } from 'framer-motion';

export default function PageHero({
  badge,
  title,
  highlight,
  description,
  stats = [],
  children
}) {
  return (
    <section className="relative overflow-hidden py-10 sm:py-16 bg-gradient-to-b from-slate-50/80 via-white to-white dark:from-[#090D1A] dark:via-[#0B1124] dark:to-[#090D1A] border-b border-gray-200/70 dark:border-slate-800/80 transition-colors">
      {/* Masked 80x80 Architectural Grid */}
      <div
        className="absolute inset-0 opacity-65 dark:opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(203, 213, 225, 0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.65) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 50% 45%, black 42%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 75% 75% at 50% 45%, black 42%, transparent 100%)'
        }}
      />

      {/* Aurora Glow + Orbital Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] bg-gradient-to-r from-blue-500/15 via-indigo-500/15 to-teal-400/15 dark:from-blue-600/20 dark:via-indigo-600/20 dark:to-teal-500/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[380px] rounded-full border border-indigo-500/10 dark:border-indigo-400/10 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          {badge && (
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full glass-card border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] shadow-sm mb-3.5 sm:mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
              </span>
              <span>{badge}</span>
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl md:text-[56px] font-extrabold text-gray-900 dark:text-white tracking-[-0.03em] leading-[1.08] mb-3 sm:mb-4">
            {title}{' '}
            {highlight && (
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 bg-clip-text text-transparent animate-gradient-x">
                {highlight}
              </span>
            )}
          </h1>

          {description && (
            <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto">
              {description}
            </p>
          )}

          {stats.length > 0 && (
            <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl glass-card border border-indigo-200/60 dark:border-white/10 inline-flex items-center gap-2 shadow-sm"
                >
                  <span className="text-xs sm:text-base font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-gray-600 dark:text-gray-300">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {children}
        </motion.div>
      </div>
    </section>
  );
}
