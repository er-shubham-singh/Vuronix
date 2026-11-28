import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, CheckIcon } from '@heroicons/react/24/outline';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';
import ServiceIcon from '../components/services/ServiceIcon';
import { services } from '../data/services';
import { projects } from '../data/projects';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#090D1A] flex items-center justify-center">
        <div className="text-center glass-card p-10 rounded-3xl">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Service not found
          </h1>
          <Button as={Link} to="/services">
            Back to Services
          </Button>
        </div>
      </div>
    );
  }

  const relatedProjects = projects
    .filter((project) => project.service === service.title)
    .slice(0, 3);

  return (
    <div className="bg-white dark:bg-[#090D1A] transition-colors">
      {/* Architectural Hero */}
      <section className="relative overflow-hidden py-10 sm:py-16 bg-gradient-to-b from-slate-50/80 via-white to-white dark:from-[#090D1A] dark:via-[#0B1124] dark:to-[#090D1A] border-b border-gray-200/70 dark:border-slate-800/80">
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
        <div className="absolute -top-20 right-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-[110px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              to="/services"
              className="inline-flex items-center text-xs sm:text-sm text-indigo-600 dark:text-teal-400 hover:underline font-semibold mb-4 sm:mb-6"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-1.5" />
              Back to Services
            </Link>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5 mb-4 sm:mb-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-teal-500 text-white flex items-center justify-center shadow-[0_14px_34px_rgba(79,70,229,0.35)] animate-float-1 shrink-0">
                <ServiceIcon iconName={service.iconName} className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <Badge variant="info">{service.badge}</Badge>
                  <Badge variant="default">{service.timeline}</Badge>
                </div>
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
                  {service.title}
                </h1>
                <p className="text-xs sm:text-sm text-indigo-600 dark:text-teal-400 font-bold mt-1.5">
                  Call us: +91 93896 44165
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {service.fullDescription || service.shortDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-10 sm:py-14 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <TiltCard intensity={4} className="rounded-2xl sm:rounded-3xl">
            <div className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8">
              <h2 className="text-xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-2.5 sm:mb-4">
                The Challenge
              </h2>
              <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {service.problemStatement}
              </p>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* Process */}
      <section className="py-10 sm:py-16 bg-white dark:bg-[#070B14] border-t-2 border-teal-300/80 dark:border-teal-500/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-2 sm:mb-3">
              Our Process
            </h2>
            <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-300">
              A structured approach that ensures successful project delivery.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {service.process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="h-full"
              >
                <TiltCard intensity={7} className="h-full rounded-2xl sm:rounded-3xl">
                  <div className="glass-card rounded-2xl sm:rounded-3xl text-center p-4 sm:p-6 h-full">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-indigo-600 to-teal-500 text-white rounded-full flex items-center justify-center text-sm sm:text-lg font-extrabold mx-auto mb-3 shadow-md">
                      {index + 1}
                    </div>
                    <h3 className="text-sm sm:text-lg font-bold text-gray-900 dark:text-white mb-1.5">
                      {step.step}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features & Technologies */}
      <section className="py-10 sm:py-16 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-cyan-300/80 dark:border-cyan-400/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-10">
            <TiltCard intensity={4} className="rounded-2xl sm:rounded-3xl h-full">
              <div className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-7 h-full">
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white mb-4 sm:mb-6">
                  What&apos;s Included
                </h2>
                <div className="space-y-3 sm:space-y-4">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <CheckIcon className="h-5 w-5 text-indigo-600 dark:text-teal-400 mr-3 mt-0.5 flex-shrink-0" />
                      {typeof feature === 'string' ? (
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      ) : (
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">{feature.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {feature.description}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {service.deliverables && service.deliverables.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-gray-200/70 dark:border-white/10">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      Key Deliverables
                    </h3>
                    <div className="space-y-2.5">
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start">
                          <CheckIcon className="h-5 w-5 text-teal-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </TiltCard>

            <TiltCard intensity={4} className="rounded-3xl h-full">
              <div className="glass-card rounded-3xl p-7 h-full flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6">
                    Technologies &amp; Stack
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {service.technologies.map((tech, index) => (
                      <div
                        key={index}
                        className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800/80 border border-gray-200/70 dark:border-white/10 text-gray-700 dark:text-gray-200 rounded-xl text-center text-sm font-semibold"
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-indigo-50 to-teal-50 dark:from-indigo-950/40 dark:to-teal-950/30 border border-indigo-100 dark:border-white/10 rounded-2xl">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    Timeline &amp; Investment
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <span>
                      Duration: <strong>{service.timeline}</strong>
                    </span>
                    <span>
                      Pricing: <strong>Call us: +91 93896 44165</strong>
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16 bg-slate-50/70 dark:bg-[#090D1A]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
                Related Case Studies
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                See how we&apos;ve helped other clients with similar challenges.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {relatedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <TiltCard intensity={6} className="h-full rounded-3xl">
                    <div className="glass-card rounded-3xl h-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-6">
                        <Badge variant="info" className="mb-3">
                          {project.industry}
                        </Badge>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {project.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                          {project.description}
                        </p>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full text-center bg-gradient-to-r from-indigo-600 to-teal-500 text-white font-bold py-2.5 rounded-full text-sm"
                        >
                          {project.url.includes('instagram.com') ? 'Visit Instagram' : 'Visit Live Site'}
                        </a>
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
        title={`Ready to Start Your ${service.title} Project?`}
        description="Let's discuss your specific goals and craft a high-impact roadmap."
        primaryLabel="Request Proposal"
        primaryTo="/contact"
        secondaryLabel="Explore More Services"
        secondaryTo="/services"
      />
    </div>
  );
}
