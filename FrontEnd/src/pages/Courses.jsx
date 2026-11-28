import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { courses } from '../data/courses';
import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';
import CourseCard from '../components/courses/CourseCard';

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
      <section className="py-5 sm:py-7 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            {courseTracks.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedTrack(track.id)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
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
            <Search className="w-4 h-4 text-indigo-500 absolute left-3.5 top-2.5 sm:top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills or courses..."
              aria-label="Search courses"
              className="w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-full glass-card text-xs text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* Courses List */}
      <section className="py-10 sm:py-16 bg-white dark:bg-[#070B14] border-t-2 border-teal-300/80 dark:border-teal-500/40 relative overflow-hidden">
        <div className="absolute top-24 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-[110px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredCourses.map((course, courseIdx) => (
              <CourseCard key={course.id} course={course} index={courseIdx} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges / Stats */}
      <section className="py-10 sm:py-14 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-cyan-300/80 dark:border-cyan-400/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 text-center">
            {courseStats.map((stat) => (
              <TiltCard key={stat.label} intensity={7} className="rounded-2xl sm:rounded-3xl">
                <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-5">
                  <div
                    className={`text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent ${stat.float}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">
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
