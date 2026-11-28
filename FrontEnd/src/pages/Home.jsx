import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Globe,
  Image as ImageIcon,
  Megaphone,
  PackageCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck
} from 'lucide-react';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import TiltCard from '../components/ui/TiltCard';
import ServicesShowcase from '../components/services/ServicesShowcase';
import { projects } from '../data/projects';
import { courses } from '../data/courses';
import { services } from '../data/services';

const courseCapsules = {
  'mern-stack': (
    <div className="flex items-center gap-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full px-5 py-3 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-xl font-bold text-blue-500 border border-blue-100 dark:border-blue-900/50">
        ⚛️
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-950/40 flex items-center justify-center text-xl font-bold text-green-500 border border-green-100 dark:border-green-900/50">
        🟢
      </div>
    </div>
  ),
  'python-developer': (
    <div className="flex items-center gap-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full px-5 py-3 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-10 h-10 rounded-full bg-yellow-50 dark:bg-yellow-950/40 flex items-center justify-center text-xl font-bold border border-yellow-100 dark:border-yellow-900/50">
        🐍
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50">
        API
      </div>
    </div>
  ),
  'ui-ux-design': (
    <div className="flex items-center gap-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full px-5 py-3 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-950/40 flex items-center justify-center text-xl font-bold text-orange-500 border border-orange-100 dark:border-orange-900/50">
        🎨
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-10 h-10 rounded-full bg-pink-50 dark:bg-pink-950/40 flex items-center justify-center text-xl font-bold text-pink-500 border border-pink-100 dark:border-pink-900/50">
        📱
      </div>
    </div>
  ),
  'wordpress-developer': (
    <div className="flex items-center gap-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full px-5 py-3 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-xl font-bold text-blue-600 border border-blue-100 dark:border-blue-900/50">
        W
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-10 h-10 rounded-full bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-xl font-bold text-teal-500 border border-teal-100 dark:border-teal-900/50">
        🛒
      </div>
    </div>
  ),
  'ai-ml-agentic-developer': (
    <div className="flex items-center gap-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full px-5 py-3 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-xl font-bold border border-indigo-100 dark:border-indigo-900/50">
        🤖
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-10 h-10 rounded-full bg-pink-50 dark:bg-pink-950/40 flex items-center justify-center text-[10px] font-extrabold text-pink-600 dark:text-pink-400 border border-pink-100 dark:border-pink-900/50">
        WEB
      </div>
    </div>
  )
};

// Sleek Orbital Floating Service Capsules (positioned cleanly around the centered hero on xl+ screens)
const orbitFloatingServices = [
  {
    slug: 'web-development',
    title: 'Web & 3D Apps',
    tag: 'React · Next.js',
    icon: Globe,
    gradient: 'from-blue-600 to-indigo-600',
    glow: 'shadow-[0_14px_38px_-10px_rgba(37,99,235,0.38)]',
    pos: 'top-8 left-4 2xl:left-12',
    yRange: [-7, 7, -7],
    rotRange: [-1.5, 1, -1.5],
    duration: 5.2
  },
  {
    slug: 'brand-identity',
    title: 'Brand Identity',
    tag: '5 Vector Logos',
    icon: Sparkles,
    gradient: 'from-purple-600 to-pink-500',
    glow: 'shadow-[0_14px_38px_-10px_rgba(168,85,247,0.36)]',
    pos: 'top-48 left-0 2xl:left-4',
    yRange: [6, -8, 6],
    rotRange: [1.5, -1, 1.5],
    duration: 6.1
  },
  {
    slug: 'product-visuals',
    title: 'Product Visuals',
    tag: 'Studio 3D Cut-Outs',
    icon: ImageIcon,
    gradient: 'from-amber-500 to-orange-500',
    glow: 'shadow-[0_14px_38px_-10px_rgba(245,158,11,0.36)]',
    pos: 'bottom-10 left-6 2xl:left-14',
    yRange: [-6, 8, -6],
    rotRange: [-1, 1.5, -1],
    duration: 5.7
  },
  {
    slug: 'ai-integration',
    title: 'AI & Chatbots',
    tag: '24/7 WhatsApp AI',
    icon: Bot,
    gradient: 'from-teal-500 to-emerald-600',
    glow: 'shadow-[0_14px_38px_-10px_rgba(20,184,166,0.38)]',
    pos: 'top-8 right-4 2xl:right-12',
    yRange: [7, -7, 7],
    rotRange: [1.5, -1, 1.5],
    duration: 5.5
  },
  {
    slug: 'marketplace-growth',
    title: 'Marketplace Ops',
    tag: 'Amazon · Flipkart',
    icon: ShoppingBag,
    gradient: 'from-indigo-600 to-blue-500',
    glow: 'shadow-[0_14px_38px_-10px_rgba(79,70,229,0.38)]',
    pos: 'top-48 right-0 2xl:right-4',
    yRange: [-8, 6, -8],
    rotRange: [-1.5, 1, -1.5],
    duration: 6.4
  },
  {
    slug: 'order-creation-processing',
    title: 'Dispatch & RTO',
    tag: '99.8% SLA Sync',
    icon: PackageCheck,
    gradient: 'from-cyan-500 to-blue-600',
    glow: 'shadow-[0_14px_38px_-10px_rgba(6,182,212,0.36)]',
    pos: 'bottom-10 right-6 2xl:right-14',
    yRange: [6, -7, 6],
    rotRange: [1, -1.5, 1],
    duration: 5.9
  }
];

const heroStats = [
  {
    id: 'projects',
    value: '25+',
    label: 'Projects Designed & Live',
    icon: Briefcase,
    accentBar: 'from-blue-500 to-indigo-500',
    colorText: 'text-blue-600 dark:text-blue-400',
    iconBg: 'bg-blue-500/12 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500/20',
    hoverGlow: 'hover:border-blue-400/70 hover:shadow-[0_20px_45px_-12px_rgba(37,99,235,0.28)]'
  },
  {
    id: 'services',
    value: '16+',
    label: 'Growth Capabilities',
    icon: TrendingUp,
    accentBar: 'from-indigo-500 to-purple-500',
    colorText: 'text-indigo-600 dark:text-indigo-400',
    iconBg: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20',
    hoverGlow: 'hover:border-indigo-400/70 hover:shadow-[0_20px_45px_-12px_rgba(79,70,229,0.28)]'
  },
  {
    id: 'sla',
    value: '99.8%',
    label: 'On-Time Dispatch SLA',
    icon: Truck,
    accentBar: 'from-teal-500 to-emerald-500',
    colorText: 'text-teal-600 dark:text-teal-400',
    iconBg: 'bg-teal-500/12 text-teal-600 dark:text-teal-400 ring-1 ring-teal-500/20',
    hoverGlow: 'hover:border-teal-400/70 hover:shadow-[0_20px_45px_-12px_rgba(20,184,166,0.28)]'
  },
  {
    id: 'campaigns',
    value: '24/7',
    label: 'AI Support & Campaigns',
    icon: Megaphone,
    accentBar: 'from-purple-500 to-pink-500',
    colorText: 'text-purple-600 dark:text-purple-400',
    iconBg: 'bg-purple-500/12 text-purple-600 dark:text-purple-400 ring-1 ring-purple-500/20',
    hoverGlow: 'hover:border-purple-400/70 hover:shadow-[0_20px_45px_-12px_rgba(147,51,234,0.28)]'
  }
];

function OrbitServiceCapsule({ item }) {
  const IconComp = item.icon;
  return (
    <motion.div
      animate={{
        y: item.yRange,
        rotate: item.rotRange
      }}
      transition={{
        duration: item.duration,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
      whileHover={{ scale: 1.07, rotate: 0, y: -4 }}
      className={`hidden xl:block absolute z-20 ${item.pos}`}
    >
      <TiltCard intensity={10} className="rounded-2xl">
        <Link
          to={`/services/${item.slug}`}
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl glass-card border border-white/80 dark:border-white/15 ${item.glow} hover:border-indigo-400/70 dark:hover:border-teal-400/60 transition-all duration-300 w-60 group cursor-pointer`}
        >
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform shrink-0`}
          >
            <IconComp className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1 text-left">
            <p className="text-xs font-extrabold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-teal-300 transition-colors truncate">
              {item.title}
            </p>
            <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400 truncate">
              {item.tag}
            </p>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-teal-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
        </Link>
      </TiltCard>
    </motion.div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const featuredProjects = projects.slice(0, 4);

  return (
    <div className="bg-white dark:bg-[#090D1A] transition-colors overflow-x-hidden">
      {/* Premium NNHire-Inspired Hero with Smooth 3D Orbiting Services */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-white dark:from-[#090D1A] dark:via-[#0B1124] dark:to-[#090D1A] pt-8 pb-14 sm:pt-12 sm:pb-20">
        {/* Masked 80x80 Architectural Grid */}
        <div
          className="absolute inset-0 opacity-65 dark:opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(203, 213, 225, 0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.65) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 70% at 50% 40%, black 42%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 75% 70% at 50% 40%, black 42%, transparent 100%)'
          }}
        />

        {/* Central Aurora Glow + Subtle Concentric Orbital Rings */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[360px] bg-gradient-to-r from-blue-500/15 via-indigo-500/15 to-teal-400/15 dark:from-blue-600/20 dark:via-indigo-600/20 dark:to-teal-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="hidden xl:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[460px] rounded-full border border-indigo-500/10 dark:border-indigo-400/10 pointer-events-none" />
        <div className="hidden xl:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1080px] h-[540px] rounded-full border border-dashed border-teal-500/15 dark:border-teal-400/10 pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative min-h-[430px] xl:min-h-[490px] flex flex-col items-center justify-center py-6">
            {/* Weightless 3D Orbiting Services (Left & Right Flanks on xl+) */}
            {orbitFloatingServices.map((item) => (
              <OrbitServiceCapsule key={item.slug} item={item} />
            ))}

            {/* Centered Architectural Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-30 text-center max-w-2xl mx-auto px-2"
            >
              {/* Luxury Status Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 mb-6 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
                </span>
                <span className="uppercase tracking-[0.14em] text-[11px] font-extrabold">
                  Vuronix · Creative Partner &amp; Growth Systems
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold text-gray-900 dark:text-white tracking-[-0.035em] leading-[1.07] mb-6">
                Scale Your Business with{' '}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 bg-clip-text text-transparent animate-gradient-x">
                  Next-Gen Digital Systems
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl mx-auto mb-8">
                One unified partner for custom websites &amp; 3D apps, 24/7 AI chatbots, brand identity suites, and high-converting Amazon, Flipkart &amp; Meesho operations.
              </p>

              {/* Premium Dual CTAs */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="btn-sheen relative overflow-hidden px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 text-white font-extrabold text-sm sm:text-base shadow-[0_14px_34px_rgba(37,99,235,0.38)] hover:shadow-[0_18px_42px_rgba(79,70,229,0.52)] hover:-translate-y-0.5 active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore 16 Services</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-8 py-3.5 rounded-full glass-card border border-gray-300/80 dark:border-white/15 text-gray-900 dark:text-white hover:border-indigo-500/60 hover:-translate-y-0.5 active:scale-95 font-bold text-sm sm:text-base transition-all inline-flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>Book Free Strategy Call</span>
                </button>
              </div>

              {/* Compact Trust Line */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  5 Vector Logos + Brand Kit
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  24/7 WhatsApp &amp; Web AI
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  99.8% Marketplace SLA
                </span>
              </div>

              {/* Responsive Floating Service Chips (< xl screens) */}
              <div className="xl:hidden flex flex-wrap justify-center gap-2.5 mt-8">
                {orbitFloatingServices.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full glass-card border border-indigo-200/70 dark:border-white/15 text-xs font-bold text-gray-800 dark:text-gray-100 hover:border-indigo-500/60 transition-all animate-float-${
                        (idx % 4) + 1
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center`}
                      >
                        <IconComp className="w-3 h-3" />
                      </span>
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* 4 Glowing Stat Cards inside Hero Fold */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18 }}
            className="max-w-6xl mx-auto mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-30"
          >
            {heroStats.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <TiltCard key={stat.id} intensity={7} className="rounded-[22px] h-full">
                  <div
                    className={`nn-stat-card relative overflow-hidden glass-card rounded-[22px] p-5 sm:p-6 flex items-center gap-4 border border-gray-200/80 dark:border-white/10 ${stat.hoverGlow} h-full group`}
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${stat.accentBar} opacity-70 group-hover:opacity-100 transition-opacity`}
                    />
                    <div
                      className={`w-13 h-13 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${stat.iconBg}`}
                    >
                      <StatIcon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-2xl sm:text-3xl font-extrabold leading-none tracking-tight ${stat.colorText}`}
                      >
                        {stat.value}
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 mt-1.5 leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </motion.div>

          {/* Silk-Edge Continuous Floating Capabilities Marquee */}
          <div className="mt-12 sm:mt-14 pt-6 border-t border-gray-200/70 dark:border-slate-800/80 relative z-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-center text-indigo-600 dark:text-teal-400 mb-5">
              All 16 Vuronix Capabilities in Motion
            </p>
            <div className="overflow-hidden relative w-full marquee-mask py-1">
              <div className="animate-marquee gap-3.5 items-center">
                {[...services, ...services].map((svc, idx) => (
                  <Link
                    key={`${svc.slug}-${idx}`}
                    to={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card border border-gray-200/80 dark:border-white/10 hover:border-indigo-500/60 text-xs font-bold text-gray-800 dark:text-gray-100 whitespace-nowrap transition-all hover:scale-105"
                  >
                    <span>{svc.icon}</span>
                    <span>{svc.title}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-teal-300">
                      {svc.badge}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Services Showcase */}
      <ServicesShowcase showBento />

      {/* Featured Work Section */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0B1020] relative overflow-hidden">
        <div className="absolute top-10 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-[110px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <span>03 · VERIFIED DELIVERIES</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Featured{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                Client Work
              </span>
            </h2>
            <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover how we&apos;ve helped businesses transform their digital presence and achieve remarkable results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <TiltCard intensity={6} className="h-full rounded-3xl">
                  <div className="h-full glass-card rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-indigo-400/60 hover:shadow-[0_22px_50px_-14px_rgba(79,70,229,0.28)]">
                    <div>
                      <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-900">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.src =
                              'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60" />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                          <Badge variant="default">{project.industry}</Badge>
                          <Badge variant="info">{project.service}</Badge>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-gray-200/70 dark:border-white/10 flex items-center justify-between">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-indigo-600 dark:text-teal-400 hover:text-indigo-700 dark:hover:text-teal-300 font-bold text-sm"
                      >
                        {project.url.includes('instagram.com')
                          ? 'Visit Instagram'
                          : 'Visit Live Website'}
                        <ArrowRightIcon className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <Button variant="secondary" size="lg" as={Link} to="/we-worked">
              View All Completed Projects
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-16 sm:py-20 bg-slate-50/70 dark:bg-[#090D1A] border-t border-gray-200/70 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-14"
          >
            <Badge variant="info" className="mb-3">
              Education &amp; Training
            </Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Featured Professional Courses
            </h2>
            <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Ready to learn MERN Full Stack, Python, UI/UX, or WordPress? We teach practical, project-based courses at highly affordable Indian prices.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <TiltCard intensity={7} className="h-full rounded-3xl">
                  <div className="glass-card rounded-3xl h-full p-4 flex flex-col justify-between group hover:border-indigo-400/60">
                    <div className="bg-gradient-to-br from-indigo-50/80 to-teal-50/80 dark:from-slate-900 dark:to-slate-800/90 w-full h-40 flex items-center justify-center rounded-2xl relative p-4 border border-indigo-100/70 dark:border-white/10">
                      <div
                        className={`transition-transform duration-500 group-hover:scale-110 animate-float-${
                          (index % 4) + 1
                        }`}
                      >
                        {courseCapsules[course.id]}
                      </div>
                    </div>

                    <div className="pt-4 flex-grow flex flex-col justify-between">
                      <div>
                        <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300 text-[10px] font-bold rounded-full w-max">
                          {course.duration}
                        </span>

                        <h3 className="text-base font-extrabold text-gray-900 dark:text-white mt-3 mb-2 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {course.title}
                        </h3>

                        <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed mb-4 line-clamp-2">
                          {course.shortDescription}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-3 pt-3 border-t border-gray-200/60 dark:border-white/10">
                          <span className="text-[10px] font-bold text-indigo-600 dark:text-teal-400 bg-indigo-50 dark:bg-indigo-950/30 px-2 py-0.5 rounded uppercase tracking-wider">
                            Call us: +91 93896 44165
                          </span>
                        </div>

                        <Link
                          to={`/courses/${course.slug}`}
                          className="w-full text-center block text-xs font-bold py-2.5 px-3 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-sm hover:shadow-md hover:scale-[1.02] transition-all"
                        >
                          View Syllabus &amp; Enrol
                        </Link>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 animate-gradient-x">
        <div className="absolute -top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 right-10 w-72 h-72 bg-teal-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
              Ready to Transform Your Digital Presence?
            </h2>
            <p className="text-base sm:text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your project and create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" as={Link} to="/contact">
                Start Your Project
              </Button>
              <Button
                variant="ghost"
                size="lg"
                as={Link}
                to="/we-worked"
                className="text-white border-white hover:bg-white hover:text-indigo-600"
              >
                View Our Work
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
