import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Handshake, Lightbulb, ShieldCheck } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';
import { teamMembers, cultureHighlights } from '../data/team';

const cultureIcons = [Handshake, Code2, Lightbulb, ShieldCheck];

const milestones = [
  {
    year: '2018',
    title: 'The Spark',
    description: 'Started as a focused engineering & design collective determined to close the gap between ideas and usable software.'
  },
  {
    year: '2021',
    title: 'Full-Stack Scaling',
    description: 'Expanded across web, mobile, and high-conversion brand systems serving fast-growing startups and D2C brands.'
  },
  {
    year: '2024',
    title: 'AI & Marketplace Engine',
    description: 'Launched dedicated AI chatbot automation and Amazon/Flipkart/Meesho growth operations under one roof.'
  },
  {
    year: 'Today',
    title: 'Vuronix Ecosystem',
    description: 'End-to-end capabilities powering digital products, creative direction, and technical education across India and globally.'
  }
];

export default function About() {
  return (
    <div className="bg-white dark:bg-[#070B14] transition-colors">
      <PageHero
        badge="About Vuronix"
        title="We're"
        highlight="Vuronix Technology"
        description="A multidisciplinary team of engineers, AI builders, designers, and marketplace strategists building digital systems that drive measurable growth."
        stats={[
          { value: '200+', label: 'Brands Empowered' },
          { value: '10+', label: 'Industries Served' },
          { value: '99.8%', label: 'Execution SLA' }
        ]}
      />

      {/* Story + Milestones */}
      <section className="py-16 sm:py-20 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40 relative overflow-hidden">
        <div className="absolute top-12 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-[110px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-8 text-center">
              Our Story
            </h2>
            <TiltCard intensity={4} className="rounded-3xl">
              <div className="glass-card rounded-3xl p-7 sm:p-10 prose prose-lg dark:prose-invert max-w-none">
                <p>
                  Founded in 2018 by a team of passionate engineers and designers, Vuronix Technology was born from a simple belief: technology should accelerate real business outcomes, not create complexity.
                </p>
                <p>
                  Today, we combine modern full-stack web &amp; mobile engineering, custom AI agents, high-resolution creative studio production, and end-to-end marketplace operations into one cohesive partner.
                </p>
                <p>
                  Our mission remains unchanged: to build digital solutions that are fast, delightful, measurable, and built to scale with every stage of your growth.
                </p>
              </div>
            </TiltCard>
          </motion.div>

          {/* Milestones Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {milestones.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="h-full"
              >
                <TiltCard intensity={7} className="h-full rounded-3xl">
                  <div className="glass-card rounded-3xl p-6 h-full relative overflow-hidden group">
                    <div className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent mb-2">
                      {item.year}
                    </div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview Section */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#070B14] border-t-2 border-teal-300/80 dark:border-teal-500/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The engineers, designers, and strategists bringing your digital visions to life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <TiltCard intensity={7} className="h-full rounded-3xl">
                  <div className="glass-card rounded-3xl text-center p-6 h-full group hover:border-indigo-400/60">
                    <div className="relative w-24 h-24 mx-auto mb-4">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-24 h-24 rounded-full object-cover ring-4 ring-indigo-500/20 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {member.name}
                    </h3>
                    <p className="text-indigo-600 dark:text-teal-400 font-semibold text-sm mb-3">
                      {member.role}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-16 sm:py-20 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-cyan-300/80 dark:border-cyan-400/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Our Culture
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Great work happens when talented people are empowered to solve meaningful problems.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cultureHighlights.map((highlight, index) => {
              const CultureIcon = cultureIcons[index % cultureIcons.length];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="h-full"
                >
                  <TiltCard intensity={8} className="h-full rounded-3xl">
                    <div className="glass-card rounded-3xl text-center p-6 h-full group hover:border-indigo-400/60">
                      <div
                        className={`depth-3d-md w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-indigo-600 to-teal-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-110 group-hover:rotate-6 transition-transform animate-float-${
                          (index % 4) + 1
                        }`}
                      >
                        <CultureIcon className="w-7 h-7" />
                      </div>
                      <h3 className="depth-3d-sm text-lg font-bold text-gray-900 dark:text-white mb-3">
                        {highlight.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Build With the Vuronix Team"
        description="Whether launching a new digital platform, scaling marketplaces, or joining a mentorship cohort, let's connect."
        primaryLabel="Get In Touch"
        primaryTo="/contact"
        secondaryLabel="Explore Our Courses"
        secondaryTo="/courses"
      />
    </div>
  );
}
