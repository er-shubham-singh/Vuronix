import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Handshake, Lightbulb, ShieldCheck } from 'lucide-react';
import { teamMembers, cultureHighlights } from '../data/team';
import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';

const cultureIcons = [Handshake, Code2, Lightbulb, ShieldCheck];

function LinkedInIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function InstagramIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function OurTeam() {
  return (
    <div className="bg-white dark:bg-[#090D1A] min-h-screen transition-colors">
      <PageHero
        badge="Meet the Professionals"
        title="Our Core"
        highlight="Leadership Team"
        description="A dedicated team of developers, AI engineers, and designers committed to building scalable digital platforms and mentoring future engineers."
        stats={[
          { value: `${teamMembers.length}`, label: 'Core Specialists' },
          { value: '100%', label: 'Hands-On Builders' },
          { value: '24/7', label: 'Client Support' }
        ]}
      />

      {/* Team Cards Section */}
      <section className="py-10 sm:py-16 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40 relative overflow-hidden">
        <div className="absolute top-20 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-[110px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="h-full"
              >
                <TiltCard intensity={7} className="h-full rounded-2xl sm:rounded-3xl">
                  <div className="glass-card rounded-2xl sm:rounded-3xl overflow-hidden h-full flex flex-col justify-between group hover:border-indigo-400/60">
                    <div>
                      <div className="relative h-56 sm:h-64 bg-slate-100 dark:bg-slate-900 overflow-hidden border-b border-gray-200/70 dark:border-white/10">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              member.name
                            )}&background=6366f1&color=fff&size=512`;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                        <div className="absolute bottom-2.5 left-3.5 right-3.5">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/25">
                            {member.role}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 sm:p-5">
                        <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white mb-0.5 group-hover:text-indigo-600 dark:group-hover:text-teal-400 transition-colors">
                          {member.name}
                        </h3>

                        <div className="text-xs text-indigo-600 dark:text-teal-400 font-semibold mb-2">
                          {member.degree}
                        </div>

                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 sm:px-5 py-3 border-t border-gray-200/60 dark:border-white/10 flex items-center justify-center gap-3">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-500 dark:text-gray-400 bg-slate-100 dark:bg-slate-800 hover:text-white hover:bg-indigo-600 rounded-full transition-all hover:scale-110"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <LinkedInIcon className="h-4 w-4" />
                      </a>
                      <a
                        href={member.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-500 dark:text-gray-400 bg-slate-100 dark:bg-slate-800 hover:text-white hover:bg-pink-600 rounded-full transition-all hover:scale-110"
                        aria-label={`${member.name} Instagram`}
                      >
                        <InstagramIcon className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-10 sm:py-16 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-teal-300/80 dark:border-teal-500/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">Our Values</h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1.5">
              What drives Vuronix and our team
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {cultureHighlights.map((val, idx) => {
              const CultureIcon = cultureIcons[idx % cultureIcons.length];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="h-full"
                >
                  <TiltCard intensity={8} className="h-full rounded-2xl sm:rounded-3xl">
                    <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-center h-full group hover:border-indigo-400/60">
                      <div
                        className={`depth-3d-md w-11 h-11 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-5 rounded-xl sm:rounded-2xl bg-gradient-to-br from-indigo-600 to-teal-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-110 group-hover:rotate-6 transition-transform animate-float-${
                          (idx % 4) + 1
                        }`}
                      >
                        <CultureIcon className="w-5 h-5 sm:w-7 sm:h-7" />
                      </div>
                      <h4 className="depth-3d-sm text-sm sm:text-lg font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">
                        {val.title}
                      </h4>
                      <p className="text-[11px] sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {val.description}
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
        title="Work Directly With Our Core Leads"
        description="No middlemen — collaborate with experienced engineers and growth specialists from day one."
        primaryLabel="Start a Conversation"
        primaryTo="/contact"
        secondaryLabel="View Completed Work"
        secondaryTo="/we-worked"
      />
    </div>
  );
}
