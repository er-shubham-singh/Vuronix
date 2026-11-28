import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeftIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ClockIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline';
import Button from '../components/ui/Button';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';
import { CourseIconStage } from '../components/courses/CourseCard';
import { courses } from '../data/courses';

export default function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((c) => c.slug === slug);
  const [activeAccordion, setActiveAccordion] = useState({ 0: true });

  if (!course) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#090D1A] flex items-center justify-center">
        <div className="text-center glass-card p-10 rounded-3xl">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Course not found
          </h1>
          <Button as={Link} to="/courses">
            Back to Courses
          </Button>
        </div>
      </div>
    );
  }

  const toggleAccordion = (index) => {
    setActiveAccordion((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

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
        <div className="absolute -top-20 right-0 w-72 h-72 bg-teal-400/15 rounded-full blur-[110px] pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              to="/courses"
              className="inline-flex items-center text-xs sm:text-sm text-indigo-600 dark:text-teal-400 hover:underline font-semibold mb-4 sm:mb-6"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-1.5" />
              Back to Courses
            </Link>

            <div className="flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
              <div className="animate-float-1 w-max">
                <CourseIconStage courseId={course.id} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-bold rounded-full">
                    {course.duration}
                  </span>
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300 text-xs font-bold rounded-full">
                    {course.syllabus.length} Modules
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mt-2.5 mb-2">
                  {course.title}
                </h1>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  <ClockIcon className="h-4 w-4 text-indigo-600 dark:text-teal-400 animate-pulse" />
                  <span>Live Mentor-Led Batches · Duration: {course.duration}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Details Grid */}
      <section className="py-10 sm:py-16 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-7 sm:gap-10 items-start">
            {/* Left Column: Description & Syllabus */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              <TiltCard intensity={3} className="rounded-2xl sm:rounded-3xl">
                <div className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-7">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white mb-2.5 sm:mb-4">
                    Course Overview
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-4 sm:mb-6">
                    {course.description}
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                    Technologies You&apos;ll Master:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {course.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-indigo-50/80 dark:bg-slate-800 border border-indigo-200/70 dark:border-white/10 rounded-full text-xs font-semibold text-indigo-700 dark:text-indigo-300 shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>

              {/* Syllabus Accordion */}
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <BookOpenIcon className="h-5 w-5 text-indigo-600 dark:text-teal-400" />
                  Course Syllabus &amp; Roadmap
                </h2>
                <div className="space-y-3">
                  {course.syllabus.map((item, idx) => {
                    const isOpen = !!activeAccordion[idx];
                    return (
                      <div key={idx} className="glass-card rounded-2xl overflow-hidden">
                        <button
                          onClick={() => toggleAccordion(idx)}
                          className="w-full flex items-center justify-between p-4 hover:bg-indigo-50/40 dark:hover:bg-slate-800/60 transition-colors text-left"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-bold px-2.5 py-0.5 bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300 rounded-md">
                              {item.week}
                            </span>
                            <span className="font-semibold text-gray-900 dark:text-white text-sm">
                              {item.topic}
                            </span>
                          </div>
                          {isOpen ? (
                            <ChevronUpIcon className="h-4 w-4 text-indigo-600 dark:text-teal-400 shrink-0" />
                          ) : (
                            <ChevronDownIcon className="h-4 w-4 text-gray-500 shrink-0" />
                          )}
                        </button>

                        <motion.div
                          initial={false}
                          animate={{
                            height: isOpen ? 'auto' : 0,
                            opacity: isOpen ? 1 : 0
                          }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 border-t border-gray-200/60 dark:border-white/10 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            {item.details}
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Pricing details & enrolment */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <TiltCard intensity={6} className="rounded-3xl">
                <div className="glass-card p-6 md:p-8 rounded-3xl">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs text-teal-700 dark:text-teal-300 font-bold tracking-wider uppercase bg-teal-50 dark:bg-teal-950/40 px-2.5 py-1 rounded-full">
                      Flexible Fee Structure
                    </span>
                  </div>

                  <div className="mb-4">
                    <span className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                      Call us: +91 93896 44165
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
                    Connect with our advisors to discuss customized scheduling, batch preferences, and budget-friendly fee packages tailored for Indian students.
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                    What&apos;s Included:
                  </h4>
                  <ul className="space-y-3 mb-8">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm">
                        <CheckIcon className="h-5 w-5 text-indigo-600 dark:text-teal-400 mr-2 flex-shrink-0" />
                        <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-3">
                    <Link
                      to="/contact"
                      className="btn-sheen relative overflow-hidden w-full text-center block text-sm font-extrabold py-3 px-4 bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 text-white rounded-full shadow-md hover:scale-[1.02] transition-all"
                    >
                      Enrol Now &amp; Connect
                    </Link>
                    <a
                      href={`https://wa.me/919389644165?text=Hi%20Vuronix,%20I%20am%20interested%20in%20the%20${encodeURIComponent(
                        course.title
                      )}%20course.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center block text-sm font-bold py-3 px-4 border border-indigo-600 dark:border-teal-400 text-indigo-600 dark:text-teal-400 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all"
                    >
                      Inquire on WhatsApp
                    </a>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to Build Real Production Projects?"
        description="Join our next cohort and learn directly from working engineers."
        primaryLabel="Book Free Demo Session"
        primaryTo="/contact"
        secondaryLabel="Browse All Courses"
        secondaryTo="/courses"
      />
    </div>
  );
}
