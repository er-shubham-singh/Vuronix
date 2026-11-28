import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { XMarkIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../../context/ThemeContext';
import {
  AnimatedBotIcon,
  AnimatedBriefcaseIcon,
  AnimatedCodeIcon,
  AnimatedHomeIcon,
  AnimatedLayersIcon,
  AnimatedMegaphoneIcon,
  AnimatedPhoneIcon,
  AnimatedSparklesIcon,
  AnimatedUsersIcon
} from '../ui/AnimatedIcons';

const navigation = [
  {
    name: 'Home',
    href: '/',
    icon: AnimatedHomeIcon,
    iconColor: 'text-blue-600 dark:text-blue-400'
  },
  {
    name: 'Services',
    href: '/services',
    icon: AnimatedCodeIcon,
    iconColor: 'text-cyan-600 dark:text-cyan-400'
  },
  {
    name: 'Courses',
    href: '/courses',
    icon: AnimatedLayersIcon,
    iconColor: 'text-teal-600 dark:text-teal-400'
  },
  {
    name: 'We Worked',
    href: '/we-worked',
    icon: AnimatedBriefcaseIcon,
    iconColor: 'text-amber-600 dark:text-amber-400'
  },
  {
    name: 'Our Team',
    href: '/our-team',
    icon: AnimatedUsersIcon,
    iconColor: 'text-rose-600 dark:text-rose-400'
  },
  {
    name: 'Blog',
    href: '/blog',
    icon: AnimatedMegaphoneIcon,
    iconColor: 'text-indigo-600 dark:text-indigo-400'
  },
  {
    name: 'Contact us',
    href: '/contact',
    icon: AnimatedPhoneIcon,
    iconColor: 'text-emerald-600 dark:text-emerald-400'
  },
  {
    name: 'FAQ',
    href: '/faq',
    icon: AnimatedBotIcon,
    iconColor: 'text-sky-600 dark:text-sky-400'
  },
  {
    name: 'About',
    href: '/about',
    icon: AnimatedSparklesIcon,
    iconColor: 'text-purple-600 dark:text-purple-400'
  }
];

const mobileDockItems = [
  {
    name: 'Home',
    href: '/',
    icon: AnimatedHomeIcon,
    gradient: 'from-blue-600 to-indigo-600',
    glow: 'shadow-[0_6px_16px_-3px_rgba(79,70,229,0.6)]',
    textColor: 'text-indigo-600 dark:text-indigo-300'
  },
  {
    name: 'Services',
    href: '/services',
    icon: AnimatedCodeIcon,
    gradient: 'from-cyan-500 to-blue-600',
    glow: 'shadow-[0_6px_16px_-3px_rgba(6,182,212,0.6)]',
    textColor: 'text-cyan-600 dark:text-cyan-300'
  },
  {
    name: 'Courses',
    href: '/courses',
    icon: AnimatedLayersIcon,
    gradient: 'from-emerald-500 to-teal-500',
    glow: 'shadow-[0_6px_16px_-3px_rgba(20,184,166,0.6)]',
    textColor: 'text-teal-600 dark:text-teal-300'
  },
  {
    name: 'Work',
    href: '/we-worked',
    icon: AnimatedBriefcaseIcon,
    gradient: 'from-amber-500 to-rose-500',
    glow: 'shadow-[0_6px_16px_-3px_rgba(245,158,11,0.6)]',
    textColor: 'text-orange-600 dark:text-amber-300'
  },
  {
    name: 'Contact',
    href: '/contact',
    icon: AnimatedPhoneIcon,
    gradient: 'from-fuchsia-600 to-pink-500',
    glow: 'shadow-[0_6px_16px_-3px_rgba(236,72,153,0.6)]',
    textColor: 'text-pink-600 dark:text-pink-300'
  }
];

function isRouteActive(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function AnimatedMenuBars({ open }) {
  return (
    <span className="relative w-4 h-3.5 flex flex-col justify-between items-center" aria-hidden="true">
      <motion.span
        animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.22 }}
        className="w-4 h-[2px] rounded-full bg-current origin-center"
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.16 }}
        className="w-3 h-[2px] rounded-full bg-current self-end"
      />
      <motion.span
        animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.22 }}
        className="w-4 h-[2px] rounded-full bg-current origin-center"
      />
    </span>
  );
}

export default function Header() {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Sleek Slim Floating Pill Navbar */}
      <nav className="sticky top-2 sm:top-3 z-50 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mt-2 sm:mt-3 mb-2 sm:mb-3">
        <div className="p-[1.5px] rounded-full bg-gradient-to-r from-indigo-500/40 via-teal-400/35 to-purple-500/40 shadow-[0_8px_24px_-8px_rgba(79,70,229,0.22)] dark:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)]">
          <div
            className="rounded-full px-3.5 sm:px-5 w-full transition-all duration-300"
            style={{
              backgroundColor: isDark ? 'rgba(11, 16, 34, 0.8)' : 'rgba(255, 255, 255, 0.82)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)'
            }}
          >
            <div className="flex justify-between items-center h-11 sm:h-12">
              {/* Brand Logo */}
              <Link to="/" className="flex items-center space-x-2 group">
                <div className="p-[1.5px] rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-teal-400 shadow-sm group-hover:scale-105 transition-transform">
                  <img
                    src="/assets/VuronixLogo.jpeg"
                    alt="Vuronix logo"
                    className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover bg-white dark:bg-slate-900"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <span className="text-xs sm:text-sm font-extrabold bg-gradient-to-r from-gray-900 via-indigo-800 to-teal-700 dark:from-white dark:via-indigo-200 dark:to-teal-300 bg-clip-text text-transparent tracking-wider uppercase">
                  VURONIX
                </span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex lg:items-center lg:space-x-1">
                {navigation
                  .filter((item) => item.href !== '/contact')
                  .map((item) => {
                    const active = isRouteActive(location.pathname, item.href);
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        className={`px-3 py-1 text-xs font-semibold rounded-full transition-all border border-transparent ${
                          active
                            ? 'text-indigo-600 dark:text-white bg-indigo-50/90 dark:bg-gray-800 border-indigo-200/70 dark:border-slate-700/60 shadow-sm'
                            : 'text-gray-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-gray-50/70 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
              </div>

              {/* Desktop Actions */}
              <div className="hidden lg:flex lg:items-center lg:space-x-3">
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="p-1.5 text-gray-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white transition-colors"
                >
                  {isDark ? (
                    <SunIcon className="h-4 w-4" />
                  ) : (
                    <MoonIcon className="h-4 w-4" />
                  )}
                </button>

                <Link
                  to="/contact"
                  className="px-3 py-1 text-xs font-semibold text-gray-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-slate-800/40 rounded-full transition-all"
                >
                  Contact
                </Link>
                <button
                  onClick={() => navigate('/contact')}
                  className="btn-sheen relative overflow-hidden inline-flex items-center justify-center font-bold rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 hover:shadow-[0_8px_22px_rgba(79,70,229,0.45)] hover:scale-105 active:scale-95 text-white shadow-sm transition-all duration-200 px-4 py-1.5 text-xs border-none"
                >
                  Get Started →
                </button>
              </div>

              {/* Compact Mobile Controls: Theme + Icon-Only Bars */}
              <div className="lg:hidden flex items-center gap-1.5">
                <motion.button
                  whileTap={{ scale: 0.88, rotate: -12 }}
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="w-8 h-8 rounded-full bg-indigo-50/90 dark:bg-slate-800/90 border border-indigo-200/70 dark:border-white/10 text-indigo-600 dark:text-amber-300 flex items-center justify-center shadow-sm"
                >
                  {isDark ? (
                    <SunIcon className="h-3.5 w-3.5 animate-spin-slow" />
                  ) : (
                    <MoonIcon className="h-3.5 w-3.5" />
                  )}
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
                  className="btn-sheen relative overflow-hidden w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 text-white shadow-[0_4px_14px_rgba(79,70,229,0.38)] flex items-center justify-center"
                >
                  <AnimatedMenuBars open={mobileOpen} />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Clean Minimal NNHire-Style Slide-Out Drawer with 3D Motion Icons */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-[60]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-slate-950/45 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative h-full w-[72vw] max-w-[260px] bg-white dark:bg-[#0B1022] border-r border-slate-200/90 dark:border-white/10 shadow-2xl flex flex-col"
            >
              {/* Clean Brand Strip */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <img
                    src="/assets/VuronixLogo.jpeg"
                    alt="Vuronix logo"
                    className="h-7 w-7 rounded-full object-cover ring-1 ring-blue-500/30"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <span className="text-sm font-extrabold tracking-wider uppercase text-slate-900 dark:text-white">
                    VURONIX
                  </span>
                </Link>

                <motion.button
                  whileTap={{ scale: 0.85, rotate: 90 }}
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                  className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                  <XMarkIcon className="h-5 w-5" />
                </motion.button>
              </div>

              {/* Clean Full-Width Rows with 3D Animated Icons */}
              <nav className="flex-1 overflow-y-auto py-3">
                {navigation.map((item, idx) => {
                  const IconComp = item.icon;
                  const active = isRouteActive(location.pathname, item.href);

                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.025 * idx, duration: 0.2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3.5 px-5 py-3 text-[15px] transition-all border-l-[3px] group ${
                          active
                            ? 'bg-blue-50/90 dark:bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-600 dark:border-blue-400 font-semibold'
                            : 'border-transparent text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 font-medium'
                        }`}
                      >
                        <span
                          className={`animate-icon-3d shrink-0 inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
                            active ? 'text-blue-600 dark:text-blue-400' : item.iconColor
                          }`}
                        >
                          <IconComp className="w-5 h-5" />
                        </span>
                        <span className="truncate">{item.name}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Slim Floating 3D Motion Mobile Bottom Dock */}
      <div className="lg:hidden fixed bottom-2 inset-x-3 z-40 pointer-events-none">
        <div className="pointer-events-auto max-w-sm mx-auto p-[1.5px] rounded-2xl bg-gradient-to-r from-blue-500/45 via-teal-400/45 to-pink-500/45 shadow-[0_12px_30px_-8px_rgba(37,99,235,0.38)] dark:shadow-[0_14px_34px_-8px_rgba(0,0,0,0.85)]">
          <div
            className="rounded-[15px] px-1 py-1 grid grid-cols-5 gap-0.5 items-center"
            style={{
              backgroundColor: isDark ? 'rgba(11, 16, 34, 0.92)' : 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)'
            }}
          >
            {mobileDockItems.map((item) => {
              const IconComp = item.icon;
              const active = isRouteActive(location.pathname, item.href);

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className="relative flex flex-col items-center justify-center py-0.5 rounded-xl transition-all active:scale-90"
                >
                  <motion.div
                    animate={active ? { y: -2, scale: 1.06 } : { y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className={`animate-icon-3d w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                      active
                        ? `bg-gradient-to-br ${item.gradient} text-white ${item.glow}`
                        : `bg-slate-100/80 dark:bg-slate-800/80 ${item.textColor} border border-gray-200/70 dark:border-white/10`
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                  </motion.div>

                  <span
                    className={`mt-0.5 text-[9px] font-bold leading-none tracking-tight ${
                      active ? item.textColor : 'text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
