import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { Search } from 'lucide-react';
import { courses } from '../data/courses';
import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';

const courseCapsules = {
  'mern-stack': (
    <div className="flex items-center gap-2.5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-full px-4 py-2.5 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-lg font-bold text-blue-500 border border-blue-100 dark:border-blue-900/50">
        ⚛️
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-9 h-9 rounded-full bg-green-50 dark:bg-green-950/40 flex items-center justify-center text-lg font-bold text-green-500 border border-green-100 dark:border-green-900/50">
        🟢
      </div>
    </div>
  ),
  'python-developer': (
    <div className="flex items-center gap-2.5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-full px-4 py-2.5 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-9 h-9 rounded-full bg-yellow-50 dark:bg-yellow-950/40 flex items-center justify-center text-lg font-bold border border-yellow-100 dark:border-yellow-900/50">
        🐍
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-9 h-9 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50">
        API
      </div>
    </div>
  ),
  'ui-ux-design': (
    <div className="flex items-center gap-2.5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-full px-4 py-2.5 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-9 h-9 rounded-full bg-orange-50 dark:bg-orange-950/40 flex items-center justify-center text-lg font-bold text-orange-500 border border-orange-100 dark:border-orange-900/50">
        🎨
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-9 h-9 rounded-full bg-pink-50 dark:bg-pink-950/40 flex items-center justify-center text-lg font-bold text-pink-500 border border-pink-100 dark:border-pink-900/50">
        📱
      </div>
    </div>
  ),
  'wordpress-developer': (
    <div className="flex items-center gap-2.5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-full px-4 py-2.5 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-lg font-bold text-blue-600 border border-blue-100 dark:border-blue-900/50">
        W
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-9 h-9 rounded-full bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-lg font-bold text-teal-500 border border-teal-100 dark:border-teal-900/50">
        🛒
      </div>
    </div>
  ),
  'ai-ml-agentic-developer': (
    <div className="flex items-center gap-2.5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-full px-4 py-2.5 shadow-md border border-indigo-100 dark:border-slate-700">
      <div className="w-9 h-9 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-lg font-bold border border-indigo-100 dark:border-indigo-900/50">
        🤖
      </div>
      <span className="text-gray-400 font-bold text-xs">→</span>
      <div className="w-9 h-9 rounded-full bg-pink-50 dark:bg-pink-950/40 flex items-center justify-center text-[10px] font-extrabold text-pink-600 dark:text-pink-400 border border-pink-100 dark:border-pink-900/50">
        WEB
      </div>
    </div>
  )
};

const courseTracks = [
  { id: 'all', label: 'All Tracks' },
  { id: 'fullstack', label: 'Full Stack & Web' },
  { id: 'ai', label: 'AI & Python' },
  { id: 'design', label: 'UI/UX & No-Code' }
];

const courseStats = [
  { value: '100%', label: 'Practical Learning', float: 'animate-float-1' },
  { value: '5+', label: 'Real Projects Per Course', float: 'animate-float-2' },
  { value: '1-on-1', label: 'Mentorship & Support', float: 'animate-float-3' },
  { value: '₹0', label: 'Hidden Charges', float: 'animate-float-4' }
];

export default function Courses() {
  const [selectedTrack, setSelectedTrack] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      const id = course.id.toLowerCase();
      const matchesTrack =
        selectedTrack === 'all' ||
        (selectedTrack === 'fullstack' && id.includes('mern')) ||
        (selectedTrack === 'ai' && (id.includes('python') || id.includes('ai'))) ||
        (selectedTrack === 'design' && (id.includes('ui-ux') || id.includes('wordpress')));
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesTrack && matchesSearch;
    });
  }, [selectedTrack, searchQuery]);

  return (
    <div className="bg-white dark:bg-[#090D1A] min-h-screen transition-colors">
      <PageHero
        badge="EduTech Academy"
        title="Learn From"
        highlight="Industry Professionals"
        description="Job-ready engineering, AI, and design programs in India at accessible fees. Build real-world projects, receive 1-on-1 mentorship, and launch your tech career."
        stats={[
          { value: `${courses.length}`, label: 'Career Tracks' },
          { value: '100%', label: 'Project-Based' },
          { value: '1-on-1', label: 'Live Mentorship' }
        ]}
      />

      {/* Filter & Search Bar */}
      <section className="py-8 bg-white dark:bg-[#0B1020] border-b border-gray-200/70 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {courseTracks.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedTrack(track.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedTrack === track.id
                    ? 'bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-md shadow-indigo-500/20'
                    : 'glass-card text-gray-700 dark:text-gray-200 hover:border-indigo-400/60'
                }`}
              >
                {track.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-indigo-500 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills or courses..."
              aria-label="Search courses"
              className="w-full pl-10 pr-4 py-2.5 rounded-full glass-card text-xs text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* Courses List */}
      <section className="py-16 sm:py-20 bg-slate-50/70 dark:bg-[#090D1A] relative overflow-hidden">
        <div className="absolute top-24 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-[110px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course, courseIdx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: courseIdx * 0.08 }}
                className="h-full"
              >
                <TiltCard intensity={6} className="h-full rounded-3xl">
                  <div className="relative glass-card rounded-3xl overflow-hidden flex flex-col justify-between h-full p-6 group hover:border-indigo-400/60">
                    <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Top Visual Area */}
                    <div className="bg-gradient-to-br from-indigo-50/90 to-teal-50/90 dark:from-slate-900 dark:to-slate-800/90 w-full h-44 flex items-center justify-center rounded-2xl relative p-4 border border-indigo-100/70 dark:border-white/10 overflow-hidden">
                      <div
                        className="absolute inset-0 opacity-40"
                        style={{
                          backgroundImage:
                            'radial-gradient(rgba(99,102,241,0.18) 1px, transparent 1px)',
                          backgroundSize: '14px 14px'
                        }}
                      />
                      <div
                        className={`relative z-10 transition-transform duration-500 group-hover:scale-110 animate-float-${
                          (courseIdx % 4) + 1
                        }`}
                      >
                        {courseCapsules[course.id]}
                      </div>
                      <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/90 dark:bg-slate-900/90 text-indigo-700 dark:text-teal-300 border border-indigo-200/70 dark:border-white/10 inline-flex items-center gap-1">
                        <BookOpenIcon className="w-3 h-3" />
                        {course.syllabus?.length || 6} Modules
                      </span>
                    </div>

                    {/* Content Area */}
                    <div className="pt-6 flex-grow flex flex-col justify-between">
                      <div>
                        <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300 text-[10px] font-bold rounded-full w-max uppercase tracking-wider">
                          {course.duration}
                        </span>

                        <h3 className="text-xl font-extrabold text-gray-900 dark:text-white mt-3 mb-2 leading-snug group-hover:text-indigo-600 dark:group-hover:text-teal-400 transition-colors">
                          {course.title}
                        </h3>

                        <p className="text-gray-600 dark:text-gray-300 text-xs leading-relaxed mb-4 line-clamp-3">
                          {course.shortDescription}
                        </p>

                        <div className="mb-6 pt-4 border-t border-gray-200/70 dark:border-white/10">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                            Technologies Covered:
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {course.technologies.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 border border-gray-200/70 dark:border-white/10 text-[11px] font-semibold text-gray-700 dark:text-gray-200 rounded-md"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-4 pt-3 border-t border-gray-200/70 dark:border-white/10">
                          <span className="text-[10px] font-bold text-indigo-600 dark:text-teal-400 bg-indigo-50 dark:bg-indigo-950/30 px-2.5 py-1 rounded-full uppercase tracking-wider">
                            Call us: +91 93896 44165
                          </span>
                        </div>

                        <Link
                          to={`/courses/${course.slug}`}
                          className="btn-sheen relative overflow-hidden w-full text-center inline-flex items-center justify-center gap-1.5 text-xs font-extrabold py-2.5 px-4 bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 text-white rounded-full shadow-sm hover:shadow-md hover:scale-[1.02] transition-all"
                        >
                          <span>View Syllabus &amp; Enrol</span>
                          <ArrowRightIcon className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges / Stats */}
      <section className="py-16 bg-white dark:bg-[#0B1020] border-t border-gray-200/70 dark:border-slate-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {courseStats.map((stat) => (
              <TiltCard key={stat.label} intensity={7} className="rounded-3xl">
                <div className="glass-card rounded-3xl p-6">
                  <div
                    className={`text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent ${stat.float}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1.5 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Unsure Which Tech Track Fits You?"
        description="Speak directly with our engineering mentors for personalized batch timing, syllabus guidance, and career planning."
        primaryLabel="Talk to a Mentor"
        primaryTo="/contact"
        secondaryLabel="Meet Our Team"
        secondaryTo="/our-team"
      />
    </div>
  );
}
