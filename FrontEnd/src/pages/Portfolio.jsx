import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';
import { portfolioProjects, industries, serviceTypes } from '../data/portfolio';

export default function Portfolio() {
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedService, setSelectedService] = useState('All');

  const filteredProjects = portfolioProjects.filter((project) => {
    const industryMatch = selectedIndustry === 'All' || project.industry === selectedIndustry;
    const serviceMatch = selectedService === 'All' || project.service === selectedService;
    return industryMatch && serviceMatch;
  });

  return (
    <div className="bg-white dark:bg-[#090D1A] transition-colors">
      <PageHero
        badge="Portfolio Showcase"
        title="Our"
        highlight="Client Portfolio"
        description="Discover how we've helped businesses across industries achieve their digital goals and drive measurable results."
        stats={[
          { value: `${portfolioProjects.length}+`, label: 'Case Studies' },
          { value: `${industries.length - 1}+`, label: 'Industries' },
          { value: 'ROI-First', label: 'Verified Outcomes' }
        ]}
      />

      {/* Filters */}
      <section className="py-5 sm:py-7 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                Industry
              </label>
              <div className="flex flex-wrap gap-2">
                {industries.map((industry) => (
                  <button
                    key={industry}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                      selectedIndustry === industry
                        ? 'bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-sm'
                        : 'glass-card text-gray-700 dark:text-gray-300 hover:border-indigo-400/50'
                    }`}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                Service
              </label>
              <div className="flex flex-wrap gap-2">
                {serviceTypes.map((service) => (
                  <button
                    key={service}
                    onClick={() => setSelectedService(service)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                      selectedService === service
                        ? 'bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-sm'
                        : 'glass-card text-gray-700 dark:text-gray-300 hover:border-indigo-400/50'
                    }`}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-10 sm:py-16 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-teal-300/80 dark:border-teal-500/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-5 sm:mb-8"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Showing {filteredProjects.length} of {portfolioProjects.length} projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="h-full"
              >
                <TiltCard intensity={6} className="h-full rounded-2xl">
                  <div className="glass-card rounded-2xl h-full overflow-hidden flex flex-col justify-between group hover:border-indigo-400/60">
                    <div>
                      <div className="relative h-44 sm:h-48 overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
                          <Badge variant="default" className="!text-[10px] !px-2 !py-0.5">
                            {project.industry}
                          </Badge>
                          <Badge variant="info" className="!text-[10px] !px-2 !py-0.5">
                            {project.service}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-5 sm:p-6">
                        <h3 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-teal-400 transition-colors truncate">
                          {project.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4 text-xs leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        <div className="grid grid-cols-2 gap-2 mb-4">
                          {project.results.slice(0, 2).map((result, idx) => (
                            <div
                              key={idx}
                              className="text-center p-2.5 rounded-xl bg-indigo-50/70 dark:bg-slate-800/70 border border-indigo-100/80 dark:border-white/5"
                            >
                              <div className="text-sm font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                                {result.value}
                              </div>
                              <div className="text-[10px] text-gray-500 dark:text-gray-400 line-clamp-1">
                                {result.metric}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {project.technologies.slice(0, 3).map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 rounded-md text-[10px] font-semibold"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="px-1.5 py-0.5 text-gray-500 dark:text-gray-400 text-[10px]">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 border-t border-gray-200/60 dark:border-white/10">
                      <Link
                        to={`/case-study/${project.slug}`}
                        className="btn-sheen relative overflow-hidden w-full py-2 px-3 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 hover:scale-[1.02] transition-all"
                      >
                        <span>View Case Study</span>
                        <ArrowRightIcon className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 glass-card rounded-3xl"
            >
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No projects match your current filters.
              </p>
              <Button
                variant="secondary"
                onClick={() => {
                  setSelectedIndustry('All');
                  setSelectedService('All');
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      <CtaBanner
        title="Ready to Create Your Success Story?"
        description="Let's discuss how we can help your business achieve measurable digital growth."
        primaryLabel="Start Your Project"
        primaryTo="/contact"
        secondaryLabel="Explore More Services"
        secondaryTo="/services"
      />
    </div>
  );
}
