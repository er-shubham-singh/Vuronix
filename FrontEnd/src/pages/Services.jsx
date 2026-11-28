import React from 'react';
import { motion } from 'framer-motion';
import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';
import ServicesShowcase from '../components/services/ServicesShowcase';
import { services, serviceCategories } from '../data/services';

export default function Services() {
  return (
    <div className="bg-white dark:bg-[#090D1A] transition-colors">
      <PageHero
        badge="Full-Suite Capabilities"
        title="Our"
        highlight="Services & Systems"
        description="Comprehensive digital engineering, AI automation, brand identity, product visuals, and marketplace growth solutions built to scale your business."
        stats={[
          { value: 'End-to-End', label: 'Digital & Growth' },
          { value: `${serviceCategories.length - 1}`, label: 'Specialized Pillars' },
          { value: '99.8%', label: 'Dispatch SLA' }
        ]}
      />

      {/* Premium Interactive 3D Tilt & Glassmorphic Services Suite */}
      <ServicesShowcase showBento={false} />

      {/* Process Overview */}
      <section className="py-20 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-teal-300/80 dark:border-teal-500/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Our Execution Process
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              A proven methodology that delivers measurable outcomes every time.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-10 left-8 right-8 h-0.5 bg-gradient-to-r from-indigo-500 via-blue-500 to-teal-500 -z-10 opacity-30" />

            {services[0].process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <TiltCard intensity={8} className="h-full rounded-3xl">
                  <div className="glass-card p-6 rounded-3xl text-center h-full group hover:border-indigo-400/60">
                    <div
                      className={`depth-3d-md w-12 h-12 bg-gradient-to-r from-indigo-600 to-teal-500 text-white rounded-full flex items-center justify-center text-lg font-extrabold mx-auto mb-5 shadow-lg shadow-indigo-600/25 group-hover:scale-110 group-hover:rotate-6 transition-transform animate-float-${
                        (index % 4) + 1
                      }`}
                    >
                      {index + 1}
                    </div>

                    <h3 className="depth-3d-sm text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {step.step}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to Get Started?"
        description="Let's discuss your project and create a custom digital or marketplace growth solution."
        primaryLabel="Request Proposal"
        primaryTo="/contact"
        secondaryLabel="View Our Work"
        secondaryTo="/we-worked"
      />
    </div>
  );
}
