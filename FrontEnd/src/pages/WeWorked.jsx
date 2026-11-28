import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowTopRightOnSquareIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { Search } from 'lucide-react';
import { projects } from '../data/projects';
import Badge from '../components/ui/Badge';
import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';

const filterCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web & App Builds' },
  { id: 'social', label: 'Social & Branding' },
  { id: 'wordpress', label: 'WordPress & Healthcare' }
];

export default function WeWorked() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const svc = project.service.toLowerCase();
      const matchesCategory =
        activeFilter === 'all' ||
        (activeFilter === 'web' && (svc.includes('web') || svc.includes('app'))) ||
        (activeFilter === 'social' && svc.includes('social')) ||
        (activeFilter === 'wordpress' && svc.includes('wordpress'));
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.industry.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="bg-white dark:bg-[#090D1A] min-h-screen transition-colors">
      <PageHero
        badge="Verified Client Deliveries"
        title="Projects We"
        highlight="Delivered & Scaled"
        description="Explore authentic websites, SaaS dashboards, and brand growth campaigns built and deployed to live production."
        stats={[
          { value: `${projects.length}+`, label: 'Live Production Systems' },
          { value: '80%+', label: 'Avg Engagement Lift' },
          { value: '100%', label: 'Production Deployed' }
        ]}
      />

      {/* Filter & Search Bar */}
      <section className="py-5 sm:py-7 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFilter(cat.id)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === cat.id
                    ? 'bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-md shadow-indigo-500/20'
                    : 'glass-card text-gray-700 dark:text-gray-200 hover:border-indigo-400/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-indigo-500 absolute left-3.5 top-2.5 sm:top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search client or industry..."
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-full glass-card text-xs text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-10 sm:py-16 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-teal-300/80 dark:border-teal-500/40 relative overflow-hidden">
        <div className="absolute top-32 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-24 left-0 w-80 h-80 bg-teal-400/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: Math.min((idx % 4) * 0.08, 0.25) }}
                className="h-full"
              >
                <TiltCard intensity={6} className="h-full rounded-2xl">
                  <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col justify-between group hover:border-indigo-400/60">
                    <div>
                      {/* Browser Frame Top Chrome */}
                      <div className="px-3 py-2 bg-slate-100/90 dark:bg-slate-900/90 border-b border-gray-200/70 dark:border-white/10 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="text-[10px] font-mono text-gray-500 dark:text-gray-400 truncate max-w-[115px] px-2 py-0.5 rounded-full bg-white/80 dark:bg-slate-800/80 border border-gray-200/60 dark:border-white/10">
                          {project.url.replace(/^https?:\/\/(www\.)?/, '').split('?')[0]}
                        </span>
                        <Badge variant="info" className="!text-[10px] !px-2 !py-0.5 truncate max-w-[105px]">
                          {project.service}
                        </Badge>
                      </div>

                      {/* Project Screenshot */}
                      <div className="relative overflow-hidden h-44 sm:h-48 bg-slate-100 dark:bg-slate-900 border-b border-gray-200/70 dark:border-white/10">
                        <img
                          src={project.image}
                          alt={`${project.title} Screenshot`}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.src =
                              'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-60" />
                        <div className="absolute bottom-2.5 left-3">
                          <Badge variant="default" className="!text-[10px] !px-2 !py-0.5">
                            {project.industry}
                          </Badge>
                        </div>
                      </div>

                      <div className="p-5 sm:p-6">
                        <h3 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-teal-400 transition-colors truncate">
                          {project.title}
                        </h3>

                        <p className="text-xs text-gray-600 dark:text-gray-300 mb-4 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        {/* Tech Used */}
                        <div className="mb-4 flex flex-wrap gap-1">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800/80 border border-gray-200/70 dark:border-white/10 text-[10px] rounded-md text-gray-700 dark:text-gray-200 font-semibold"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="px-1.5 py-0.5 text-[10px] text-gray-400 font-semibold">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>

                        {/* Impact Results */}
                        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-200/70 dark:border-white/10">
                          {project.results.map((result, rIdx) => (
                            <div
                              key={rIdx}
                              className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-slate-800/70 border border-indigo-100/80 dark:border-white/5"
                            >
                              <div className="text-sm font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                                {result.value}
                              </div>
                              <div className="text-[10px] text-gray-600 dark:text-gray-300 font-medium line-clamp-1">
                                {result.metric}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex items-center gap-2 depth-3d-md">
                      <Link
                        to={`/case-study/${project.slug}`}
                        className="flex-1 flex items-center justify-center gap-1 py-2 px-2.5 rounded-full glass-card border border-gray-300/80 dark:border-white/15 text-[11px] font-bold text-gray-800 dark:text-white hover:border-indigo-500/60 hover:-translate-y-0.5 transition-all"
                      >
                        <span>Case Study</span>
                        <ArrowRightIcon className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sheen relative overflow-hidden flex-1 flex items-center justify-center gap-1 py-2 px-2.5 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 text-[11px] font-extrabold text-white shadow-sm hover:shadow-md hover:scale-[1.03] active:scale-95 transition-all"
                      >
                        <span>
                          {project.url.includes('instagram.com') ? 'Instagram' : 'Live Site'}
                        </span>
                        <ArrowTopRightOnSquareIcon className="h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need a High-Impact Product Built for Your Brand?"
        description="From custom websites and mobile apps to marketplace scaling, our team takes your vision from concept to live production."
        primaryLabel="Consult With Our Experts"
        primaryTo="/contact"
        secondaryLabel="Explore More Services"
        secondaryTo="/services"
      />
    </div>
  );
}
