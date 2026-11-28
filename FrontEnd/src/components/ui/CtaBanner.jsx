import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

export default function CtaBanner({
  title = 'Ready to Transform Your Digital Presence?',
  description = "Let's discuss your goals and build a custom digital or marketplace growth system that delivers measurable ROI.",
  primaryLabel = 'Start Your Project',
  primaryTo = '/contact',
  secondaryLabel = 'Explore More Services',
  secondaryTo = '/services'
}) {
  return (
    <section className="relative overflow-hidden py-10 sm:py-16 bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 animate-gradient-x">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />
      <div className="absolute -top-24 left-12 w-72 h-72 bg-white/15 rounded-full blur-3xl pointer-events-none animate-float-1" />
      <div className="absolute -bottom-24 right-12 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl pointer-events-none animate-float-2" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2.5 sm:mb-4 tracking-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-xl text-indigo-100 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              to={primaryTo}
              className="btn-sheen relative overflow-hidden px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full bg-white text-indigo-700 font-extrabold text-xs sm:text-base shadow-[0_12px_30px_rgba(15,23,42,0.25)] hover:scale-105 active:scale-95 transition-all inline-flex items-center justify-center gap-2"
            >
              <span>{primaryLabel}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            {secondaryLabel && secondaryTo && (
              <Link
                to={secondaryTo}
                className="px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full border border-white/60 bg-white/10 backdrop-blur-md text-white font-bold text-xs sm:text-base hover:bg-white hover:text-indigo-700 hover:scale-105 active:scale-95 transition-all inline-flex items-center justify-center"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
