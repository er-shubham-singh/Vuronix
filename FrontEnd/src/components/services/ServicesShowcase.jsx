import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Search
} from 'lucide-react';
import TiltCard from '../ui/TiltCard';
import ServiceIcon from './ServiceIcon';
import {
  AnimatedBotIcon,
  AnimatedCodeIcon,
  AnimatedMegaphoneIcon,
  AnimatedPaletteIcon,
  AnimatedSparklesIcon,
  MovingCartIcon
} from '../ui/AnimatedIcons';
import { services, serviceCategories } from '../../data/services';

const bentoCards = [
  {
    slug: 'brand-identity',
    titleTop: 'Visual',
    titleBottom: 'identity',
    description:
      'We design visual systems that feel right, stand out, and stay relevant over time. Includes 5 Vector Logo PDF suites and complete brand kit.',
    tags: ['5 Vector Logos', 'Brand Kit'],
    variant: 'light',
    icon: AnimatedPaletteIcon
  },
  {
    slug: 'marketplace-growth',
    titleTop: 'Brand',
    titleBottom: 'strategy & E-Com',
    description:
      'We define your marketplace direction, cataloging, and daily operations to help you stand out and grow on Amazon, Flipkart & Meesho.',
    tags: ['Amazon & Flipkart', 'A+ Listings'],
    variant: 'accent',
    icon: MovingCartIcon
  },
  {
    slug: 'web-development',
    titleTop: 'Creative',
    titleBottom: 'direction & Web',
    description:
      'Shaping the tone, message, and visual feel of your brand across high-converting React, Next.js, and interactive 3D platforms.',
    tags: ['Interactive 3D', 'Modern Dev'],
    variant: 'light',
    icon: AnimatedCodeIcon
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
    variant: 'light',
    icon: AnimatedBotIcon
  },
  {
    slug: 'campaigns-marketing',
    titleTop: 'Motion &',
    titleBottom: 'content',
    description:
      'From motion design to content — we create visuals that capture attention and tell your story across print flyers & social media creatives.',
    tags: ['Print PDFs', 'Social Visuals'],
    variant: 'accent',
    icon: AnimatedMegaphoneIcon
  }
];

function BentoCard({ item, onSelect }) {
  const isAccent = item.variant === 'accent';
  const TopicIcon = item.icon;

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
        className={`h-full p-4 sm:p-5 rounded-2xl sm:rounded-3xl transition-all duration-300 cursor-pointer flex flex-col justify-between group min-h-[150px] sm:min-h-[185px] ${
          isAccent
            ? 'bg-gradient-to-br from-indigo-600 via-blue-600 to-teal-600 text-white shadow-[0_14px_35px_-10px_rgba(79,70,229,0.55)] hover:shadow-[0_20px_45px_-10px_rgba(20,184,166,0.5)]'
            : 'glass-card hover:border-indigo-400/60 dark:hover:border-indigo-400/50 hover:shadow-[0_16px_36px_-10px_rgba(79,70,229,0.2)]'
        }`}
      >
        <div className="flex items-start justify-between gap-2.5 depth-3d-md">
          <span
            className={`text-lg sm:text-2xl font-extrabold leading-tight ${
              isAccent ? 'text-white' : 'text-gray-900 dark:text-white'
            }`}
          >
            {item.titleTop}
            <br />
            {item.titleBottom}
          </span>
          <div
            className={`animate-icon-3d w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all duration-300 shrink-0 group-hover:scale-110 ${
              isAccent
                ? 'bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-[0_8px_22px_rgba(15,23,42,0.2)] group-hover:bg-white group-hover:text-indigo-600'
                : 'bg-gradient-to-br from-indigo-600 via-blue-600 to-teal-500 text-white shadow-[0_10px_24px_rgba(79,70,229,0.32)]'
            }`}
          >
            <TopicIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        </div>

        <div className="space-y-2 mt-2.5 sm:mt-4 depth-3d-sm">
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
      className="py-10 sm:py-16 relative overflow-hidden bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40 shadow-[inset_0_12px_28px_-14px_rgba(79,70,229,0.16)] dark:shadow-[inset_0_12px_32px_-12px_rgba(79,70,229,0.28)] transition-colors"
    >
      {/* Ambient Glowing Orbs */}
      <div className="absolute top-24 -left-16 w-72 h-72 bg-indigo-500/15 dark:bg-indigo-500/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-12 -right-16 w-80 h-80 bg-teal-400/20 dark:bg-teal-500/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Distinct Mobile & Desktop Section Marker */}
        <div className="flex items-center gap-3 mb-3.5 sm:mb-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white dark:bg-slate-900 border border-indigo-300/80 dark:border-indigo-400/40 text-indigo-700 dark:text-indigo-300 text-[10px] sm:text-xs font-extrabold uppercase tracking-widest shadow-sm">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            <span>{showBento ? '02 · FEATURED CAPABILITIES' : 'COMPLETE SERVICE SUITE'}</span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-indigo-300 via-teal-300/70 to-transparent dark:from-indigo-400/50 dark:via-teal-400/30" />
        </div>

        {/* Heading + Search (Search shown only on full /services page) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-9">
          <div className="space-y-1.5 sm:space-y-2 max-w-2xl">
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-teal-400">
              {showBento ? 'CORE CAPABILITIES' : 'COMPREHENSIVE CAPABILITIES'}
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              High-Impact Services{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 bg-clip-text text-transparent">
                Engineered to Scale.
              </span>
            </h2>
            <p className="text-xs sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              {showBento
                ? "We focus on the high-impact creative, engineering, AI, and marketplace pillars that drive real growth."
                : 'From custom codebases and AI chatbots to marketplace operations, product visuals, and print-ready master deliverables.'}
            </p>
          </div>

          {!showBento && (
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-indigo-500 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search capabilities..."
                aria-label="Search capabilities"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-indigo-200 dark:border-slate-700 text-xs text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-sm transition-all"
              />
            </div>
          )}
        </div>

        {showBento ? (
          /* Home Page: Curated Few Featured Services + Explore More Services CTA */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.12 }}
            className="space-y-3.5 sm:space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
              {bentoCards.map((item) => (
                <BentoCard key={item.slug} item={item} onSelect={handleOpenService} />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-5 items-stretch">
              <TiltCard intensity={5} className="md:col-span-4 rounded-2xl sm:rounded-3xl h-full">
                <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl glass-card flex flex-col justify-between min-h-[150px] sm:min-h-[185px] h-full group">
                  <div className="flex items-start justify-between gap-2.5 depth-3d-md">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-teal-400">
                        THE VURONIX PROMISE
                      </span>
                      <h4 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white leading-snug">
                        &ldquo;You don&apos;t need everything — just what works.&rdquo;
                      </h4>
                    </div>
                    <div className="animate-icon-3d w-10 h-10 rounded-xl sm:rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-600 dark:text-teal-300 flex items-center justify-center shrink-0">
                      <AnimatedSparklesIcon className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="depth-3d-sm text-xs text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                    We don&apos;t offer a fixed generic set of services — we combine the exact tools to solve your specific goals with focused ROI.
                  </p>
                </div>
              </TiltCard>

              {secondRowBento.map((item) => (
                <div key={item.slug} className="md:col-span-4">
                  <BentoCard item={item} onSelect={handleOpenService} />
                </div>
              ))}
            </div>

            <div className="pt-3 sm:pt-5 text-center">
              <Link
                to="/services"
                className="btn-sheen relative overflow-hidden px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 shadow-[0_12px_30px_rgba(79,70,229,0.35)] hover:shadow-[0_16px_36px_rgba(20,184,166,0.45)] hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2.5"
              >
                <span>Explore More Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        ) : (
          /* Full /services Page: Category Filter Pills + All 3D Tilt Cards */
          <>
            <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5 sm:mb-7 no-scrollbar">
              {serviceCategories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-md shadow-indigo-500/25'
                        : 'bg-white/90 dark:bg-slate-900/80 text-gray-700 dark:text-gray-200 hover:bg-indigo-100/70 dark:hover:bg-slate-800 border border-indigo-200/70 dark:border-slate-700/80'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {filteredServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredServices.map((service, index) => {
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
                      <TiltCard intensity={6} className="h-full rounded-2xl sm:rounded-3xl">
                        <div className="relative h-full glass-card p-4 sm:p-5 rounded-2xl sm:rounded-3xl flex flex-col justify-between hover:border-indigo-400/60 dark:hover:border-indigo-400/50 hover:shadow-[0_20px_45px_-12px_rgba(79,70,229,0.22)] dark:hover:shadow-[0_20px_50px_-12px_rgba(99,102,241,0.3)] group">
                          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                          <div>
                            <div className="flex items-start justify-between gap-2.5 mb-2.5 sm:mb-3.5">
                              <div
                                className={`depth-3d-md w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-teal-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 ${floatClass}`}
                              >
                                <ServiceIcon iconName={service.iconName} className="w-5 h-5" animated />
                              </div>

                              <span className="depth-3d-sm inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] font-bold tracking-wide bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
                                {service.badge}
                              </span>
                            </div>

                            <h3 className="depth-3d-sm text-base sm:text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                              {service.title}
                            </h3>
                            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1.5 leading-relaxed line-clamp-2">
                              {service.shortDescription}
                            </p>

                            {service.deliverables && service.deliverables.length > 0 && (
                              <div className="mt-3 pt-2.5 border-t border-gray-200/70 dark:border-white/10 flex flex-wrap items-center gap-1.5">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 dark:text-teal-400 mr-0.5">
                                  Includes:
                                </span>
                                {service.deliverables.slice(0, 2).map((deliverable, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-medium bg-slate-100/90 dark:bg-slate-800/80 text-gray-700 dark:text-gray-200 border border-gray-200/80 dark:border-white/10"
                                  >
                                    <CheckCircle2 className="w-3 h-3 text-teal-500 shrink-0" />
                                    <span className="truncate max-w-[140px]">{deliverable}</span>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="mt-3.5 pt-3 border-t border-gray-200/80 dark:border-white/10 flex items-center justify-between gap-2">
                            <Link
                              to={`/services/${service.slug}`}
                              className="hidden sm:inline-block text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                            >
                              View Blueprint
                            </Link>
                            <Link
                              to={`/services/${service.slug}`}
                              className="btn-sheen relative overflow-hidden w-full sm:w-auto px-4 py-2 sm:py-1.5 rounded-full text-xs font-extrabold text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 shadow-[0_6px_18px_rgba(79,70,229,0.28)] hover:shadow-[0_10px_25px_rgba(79,70,229,0.45)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1.5"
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
          </>
        )}
      </div>
    </section>
  );
}
