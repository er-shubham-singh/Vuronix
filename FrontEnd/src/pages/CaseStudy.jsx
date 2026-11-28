import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';
import { projects } from '../data/projects';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#090D1A] flex items-center justify-center">
        <div className="text-center glass-card p-10 rounded-3xl">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Case study not found
          </h1>
          <Button as={Link} to="/we-worked">
            Back to Completed Projects
          </Button>
        </div>
      </div>
    );
  }

  const relatedProjects = projects
    .filter((p) => p.id !== project.id && p.industry === project.industry)
    .slice(0, 2);

  return (
    <div className="bg-white dark:bg-[#090D1A] transition-colors">
      {/* Architectural Hero */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-slate-50/80 via-white to-white dark:from-[#090D1A] dark:via-[#0B1124] dark:to-[#090D1A] border-b border-gray-200/70 dark:border-slate-800/80">
        <div
          className="absolute inset-0 opacity-60 dark:opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(203, 213, 225, 0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.6) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 75% at 50% 45%, black 42%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 75% 75% at 50% 45%, black 42%, transparent 100%)'
          }}
        />
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-indigo-500/15 rounded-full blur-[110px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              to="/we-worked"
              className="inline-flex items-center text-indigo-600 dark:text-teal-400 hover:underline font-semibold mb-6"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Back to Completed Projects
            </Link>

            <div className="flex items-center gap-3 mb-5">
              <Badge variant="default">{project.industry}</Badge>
              <Badge variant="info">{project.service}</Badge>
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              {project.fullDescription || project.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Screenshot Showcase */}
      <section className="py-12 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <TiltCard intensity={4} className="rounded-3xl">
              <div className="glass-card rounded-3xl overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border-b border-gray-200/70 dark:border-white/10 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-3 text-xs font-mono text-gray-500 dark:text-gray-400 truncate">
                    {project.url}
                  </span>
                </div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-96 object-cover object-top"
                />
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      {/* Key Results */}
      <section className="py-16 bg-white dark:bg-[#070B14] border-t-2 border-teal-300/80 dark:border-teal-500/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
              Key Results
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Measurable impact delivered for our client.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.results?.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <TiltCard intensity={7} className="rounded-3xl">
                  <div className="glass-card rounded-3xl text-center p-8">
                    <div className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent mb-2">
                      {result.value}
                    </div>
                    <div className="text-gray-600 dark:text-gray-300 font-medium">
                      {result.metric}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies & Live Link */}
      <section className="py-16 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-cyan-300/80 dark:border-cyan-400/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <TiltCard intensity={4} className="rounded-3xl">
            <div className="glass-card rounded-3xl p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Technologies &amp; Channels Used
              </h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies?.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3.5 py-1.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/30 rounded-full text-sm font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 text-white font-bold text-sm hover:scale-105 transition-transform"
                >
                  <span>
                    {project.url.includes('instagram.com') ? 'Visit Instagram' : 'Visit Live Website'}
                  </span>
                  <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </TiltCard>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16 bg-slate-50/70 dark:bg-[#090D1A]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
                Related Projects
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                More success stories from the {project.industry} industry.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {relatedProjects.map((relatedProject, index) => (
                <motion.div
                  key={relatedProject.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  <TiltCard intensity={6} className="h-full rounded-3xl">
                    <div className="glass-card rounded-3xl h-full overflow-hidden group">
                      <img
                        src={relatedProject.image}
                        alt={relatedProject.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="p-6">
                        <Badge variant="info" className="mb-3">
                          {relatedProject.service}
                        </Badge>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {relatedProject.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                          {relatedProject.description}
                        </p>
                        <Link
                          to={`/case-study/${relatedProject.slug}`}
                          className="block w-full text-center bg-gradient-to-r from-indigo-600 to-teal-500 text-white font-bold py-2.5 rounded-full hover:scale-[1.02] transition-transform text-sm"
                        >
                          View Case Study
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner
        title="Ready to Achieve Similar Results?"
        description="Let's discuss how we can help transform and scale your business."
        primaryLabel="Start Your Project"
        primaryTo="/contact"
        secondaryLabel="View More Work"
        secondaryTo="/we-worked"
      />
    </div>
  );
}
