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
      <section className="py-8 bg-white/80 dark:bg-[#0B1020] border-b border-gray-200/70 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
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
            <Search className="w-4 h-4 text-indigo-500 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search client or industry..."
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2.5 rounded-full glass-card text-xs text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-16 sm:py-20 bg-slate-50/70 dark:bg-[#090D1A] relative overflow-hidden">
        <div className="absolute top-32 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-24 left-0 w-80 h-80 bg-teal-400/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min((idx % 4) * 0.08, 0.25) }}
                className="h-full"
              >
                <TiltCard intensity={6} className="h-full rounded-3xl">
                  <div className="glass-card rounded-3xl overflow-hidden h-full flex flex-col justify-between group hover:border-indigo-400/60">
                    <div>
                      {/* Browser Frame Top Chrome */}
                      <div className="px-4 py-2.5 bg-slate-100/90 dark:bg-slate-900/90 border-b border-gray-200/70 dark:border-white/10 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="text-[10px] font-mono text-gray-500 dark:text-gray-400 truncate max-w-[200px] px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-slate-800/80 border border-gray-200/60 dark:border-white/10">
                          {project.url.replace(/^https?:\/\/(www\.)?/, '').split('?')[0]}
                        </span>
                        <Badge variant="info">{project.service}</Badge>
                      </div>

                      {/* Project Screenshot */}
                      <div className="relative overflow-hidden h-56 md:h-64 bg-slate-100 dark:bg-slate-900 border-b border-gray-200/70 dark:border-white/10">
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
                        <div className="absolute bottom-3 left-4">
                          <Badge variant="default">{project.industry}</Badge>
                        </div>
                      </div>

                      <div className="p-6 md:p-8">
                        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 dark:text-white mb-2.5 group-hover:text-indigo-600 dark:group-hover:text-teal-400 transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                          {project.fullDescription}
                        </p>

                        {/* Tech Used */}
                        <div className="mb-6">
                          <h5 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                            Technologies &amp; Channels:
                          </h5>
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800/80 border border-gray-200/70 dark:border-white/10 text-xs rounded-lg text-gray-700 dark:text-gray-200 font-semibold"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Impact Results */}
                        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200/70 dark:border-white/10">
                          {project.results.map((result, rIdx) => (
                            <div
                              key={rIdx}
                              className="p-3 rounded-2xl bg-indigo-50/70 dark:bg-slate-800/70 border border-indigo-100/80 dark:border-white/5"
                            >
                              <div className="text-lg font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                                {result.value}
                              </div>
                              <div className="text-xs text-gray-600 dark:text-gray-300 font-medium">
                                {result.metric}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 md:px-8 pb-6 md:pb-8 flex flex-col sm:flex-row gap-3">
                      <Link
                        to={`/case-study/${project.slug}`}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full glass-card border border-gray-300/80 dark:border-white/15 text-xs font-bold text-gray-800 dark:text-white hover:border-indigo-500/60 transition-all"
                      >
                        <span>Case Study</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sheen relative overflow-hidden flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 text-xs font-extrabold text-white shadow-sm hover:shadow-md hover:scale-[1.02] transition-all"
                      >
                        <span>
                          {project.url.includes('instagram.com') ? 'Visit Instagram' : 'Visit Live Site'}
                        </span>
                        <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" />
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
        secondaryLabel="Explore 16 Services"
        secondaryTo="/services"
      />
    </div>
  );
}
