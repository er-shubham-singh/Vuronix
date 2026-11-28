import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Cpu,
  FileSpreadsheet,
  Globe,
  Image,
  Megaphone,
  MessageSquareCode,
  PackageCheck,
  RotateCcw,
  Search,
  Share2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Truck
} from 'lucide-react';
import TiltCard from '../ui/TiltCard';
import { services, serviceCategories } from '../../data/services';

const iconMap = {
  Globe,
  Smartphone,
  Cpu,
  MessageSquareCode,
  TrendingUp,
  Sparkles,
  ShoppingBag,
  Image,
  Megaphone,
  Share2,
  PackageCheck,
  FileSpreadsheet,
  Truck,
  RotateCcw,
  Boxes,
  Store
};

const bentoCards = [
  {
    slug: 'brand-identity',
    titleTop: 'Visual',
    titleBottom: 'identity',
    description:
      'We design visual systems that feel right, stand out, and stay relevant over time. Includes 5 Vector Logo PDF suites and complete brand kit.',
    tags: ['5 Vector Logos', 'Brand Kit'],
    variant: 'light'
  },
  {
    slug: 'marketplace-growth',
    titleTop: 'Brand',
    titleBottom: 'strategy & E-Com',
    description:
      'We define your marketplace direction, cataloging, and daily operations to help you stand out and grow on Amazon, Flipkart & Meesho.',
    tags: ['Amazon & Flipkart', 'A+ Listings'],
    variant: 'accent'
  },
  {
    slug: 'web-development',
    titleTop: 'Creative',
    titleBottom: 'direction & Web',
    description:
      'Shaping the tone, message, and visual feel of your brand across high-converting React, Next.js, and interactive 3D platforms.',
    tags: ['Interactive 3D', 'Modern Dev'],
    variant: 'light'
  }
];

const secondRowBento = [
  {
    slug: 'ai-integration',
    titleTop: 'AI agents &',
    titleBottom: 'automation',
    description:
      'Designing intelligent conversational chatbots, automated WhatsApp intake agents, and CRM sync to capture and engage users 24/7.',
    tags: ['WhatsApp AI', 'Lead Qualifier'],
    variant: 'light'
  },
  {
    slug: 'campaigns-marketing',
    titleTop: 'Motion &',
    titleBottom: 'content',
    description:
      'From motion design to content — we create visuals that capture attention and tell your story across 5 print flyers & 5 social media PDFs.',
    tags: ['5 Print PDFs', '5 Social Visuals'],
    variant: 'accent'
  }
];

function BentoCard({ item, onSelect }) {
  const isAccent = item.variant === 'accent';

  return (
    <TiltCard intensity={6} className="h-full rounded-3xl">
      <div
        onClick={() => onSelect(item.slug)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(item.slug);
          }
        }}
        className={`h-full p-5 sm:p-6 rounded-3xl transition-all duration-300 cursor-pointer flex flex-col justify-between group min-h-[195px] ${
          isAccent
            ? 'bg-gradient-to-br from-indigo-600 via-blue-600 to-teal-600 text-white shadow-[0_14px_35px_-10px_rgba(79,70,229,0.55)] hover:shadow-[0_20px_45px_-10px_rgba(20,184,166,0.5)]'
            : 'glass-card hover:border-indigo-400/60 dark:hover:border-indigo-400/50 hover:shadow-[0_16px_36px_-10px_rgba(79,70,229,0.2)]'
        }`}
      >
        <div className="flex items-start justify-between">
          <span
            className={`text-xl sm:text-2xl font-extrabold leading-tight ${
              isAccent ? 'text-white' : 'text-gray-900 dark:text-white'
            }`}
          >
            {item.titleTop}
            <br />
            {item.titleBottom}
          </span>
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm ${
              isAccent
                ? 'bg-white/20 text-white group-hover:bg-white group-hover:text-indigo-600'
                : 'bg-gray-900 text-white dark:bg-white dark:text-gray-900 group-hover:bg-indigo-600 group-hover:text-white'
            }`}
          >
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        <div className="space-y-2.5 mt-4">
          <p
            className={`text-xs leading-relaxed line-clamp-2 ${
              isAccent ? 'text-white/90' : 'text-gray-600 dark:text-gray-300'
            }`}
          >
            {item.description}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  isAccent
                    ? 'bg-white/20 text-white backdrop-blur-sm'
                    : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-200 border border-indigo-200/70 dark:border-indigo-500/30'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export default function ServicesShowcase({ showBento = false }) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory =
        selectedCategory === 'all' || service.category === selectedCategory;
      const matchesSearch =
        !query ||
        service.title.toLowerCase().includes(query) ||
        service.shortDescription.toLowerCase().includes(query) ||
        service.badge.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleOpenService = (slug) => {
    navigate(`/services/${slug}`);
  };

  return (
    <section
      id="services"
      className="py-16 sm:py-20 relative overflow-hidden bg-slate-50/70 dark:bg-[#090D1A] border-t border-gray-200/70 dark:border-slate-800/80 transition-colors"
    >
      {/* Ambient Glowing Orbs */}
      <div className="absolute top-24 -left-16 w-72 h-72 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-12 -right-16 w-80 h-80 bg-teal-400/15 dark:bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Eyebrow */}
        <div className="flex items-center gap-3 mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-[10px] sm:text-xs font-bold uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
            <span>{showBento ? '02 · FEATURED CAPABILITIES' : 'COMPLETE SERVICE SUITE'}</span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-indigo-200 via-teal-200/60 to-transparent dark:from-indigo-500/40 dark:via-teal-500/20" />
        </div>

        {/* Heading + Search / CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-teal-400">
              COMPREHENSIVE CAPABILITIES ({services.length} SERVICES)
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              High-Impact Services{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 bg-clip-text text-transparent">
                Engineered to Scale.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              From custom codebases and AI chatbots to marketplace operations, product visuals, and print-ready master deliverables.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-indigo-500 absolute left-3.5 top-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search capabilities..."
              aria-label="Search capabilities"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-gray-200 dark:border-slate-700 text-xs text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Featured Bento Pillars (on Home) */}
        {showBento && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-5 mb-14"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {bentoCards.map((item) => (
                <BentoCard key={item.slug} item={item} onSelect={handleOpenService} />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              <div className="md:col-span-4 p-5 sm:p-6 rounded-3xl glass-card flex flex-col justify-between min-h-[190px]">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-teal-400">
                    THE VURONIX PROMISE
                  </span>
                  <h4 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white leading-snug">
                    &ldquo;You don&apos;t need everything — just what works.&rdquo;
                  </h4>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-2.5 leading-relaxed">
                  We don&apos;t offer a fixed generic set of services — we combine the exact tools to solve your specific goals with focused ROI.
                </p>
              </div>

              {secondRowBento.map((item) => (
                <div key={item.slug} className="md:col-span-4">
                  <BentoCard item={item} onSelect={handleOpenService} />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {serviceCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-md shadow-indigo-500/25'
                    : 'bg-white/90 dark:bg-slate-900/80 text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-700/80'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 3D Tilt Glassmorphic Service Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredServices.map((service, index) => {
              const IconComponent = iconMap[service.iconName] || Globe;
              const floatClass = `animate-float-${(index % 4) + 1}`;

              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min((index % 6) * 0.06, 0.3)
                  }}
                  viewport={{ once: true, amount: 0.1 }}
                  className="h-full"
                >
                  <TiltCard intensity={6} className="h-full rounded-3xl">
                    <div className="relative h-full glass-card p-5 sm:p-6 rounded-3xl flex flex-col justify-between hover:border-indigo-400/60 dark:hover:border-indigo-400/50 hover:shadow-[0_20px_45px_-12px_rgba(79,70,229,0.22)] dark:hover:shadow-[0_20px_50px_-12px_rgba(99,102,241,0.3)] group">
                      {/* Top Accent Shimmer Line */}
                      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      <div>
                        {/* Card Top Row: Animated Icon + Badge */}
                        <div className="flex items-start justify-between gap-3 mb-3.5">
                          <div
                            className={`w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-teal-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 ${floatClass}`}
                          >
                            <IconComponent className="w-5 h-5" />
                          </div>

                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
                            {service.badge}
                          </span>
                        </div>

                        {/* Title & Short Description */}
                        <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 leading-relaxed line-clamp-2">
                          {service.shortDescription}
                        </p>

                        {/* Deliverables Chips */}
                        {service.deliverables && service.deliverables.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-gray-200/70 dark:border-white/10 flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 dark:text-teal-400 mr-0.5">
                              Includes:
                            </span>
                            {service.deliverables.slice(0, 2).map((deliverable, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100/90 dark:bg-slate-800/80 text-gray-700 dark:text-gray-200 border border-gray-200/80 dark:border-white/10"
                              >
                                <CheckCircle2 className="w-3 h-3 text-teal-500 shrink-0" />
                                <span className="truncate max-w-[145px]">{deliverable}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Bottom CTA Bar */}
                      <div className="mt-5 pt-3.5 border-t border-gray-200/80 dark:border-white/10 flex items-center justify-between gap-2">
                        <Link
                          to={`/services/${service.slug}`}
                          className="hidden sm:inline-block text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                          View Blueprint
                        </Link>
                        <Link
                          to={`/services/${service.slug}`}
                          className="w-full sm:w-auto px-4 py-2 sm:py-1.5 rounded-full text-xs font-extrabold text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 shadow-[0_6px_18px_rgba(79,70,229,0.28)] hover:shadow-[0_10px_25px_rgba(79,70,229,0.45)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                        >
                          <span>Explore More</span>
                          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-14 glass-card rounded-3xl">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              No capabilities matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2 rounded-full text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {showBento && (
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="px-8 py-3.5 rounded-full font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 shadow-[0_10px_28px_rgba(79,70,229,0.35)] hover:shadow-[0_14px_34px_rgba(20,184,166,0.45)] hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2.5"
            >
              <span>Explore All {services.length} Services (Marketplaces, Visuals, Print &amp; More)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
