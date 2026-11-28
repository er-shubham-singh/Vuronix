import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import TiltCard from '../ui/TiltCard';
import {
  AnimatedBlocksIcon,
  AnimatedBotIcon,
  AnimatedCodeIcon,
  AnimatedCpuIcon,
  AnimatedDatabaseIcon,
  AnimatedLayersIcon,
  AnimatedPaletteIcon,
  AnimatedSparklesIcon,
  AnimatedTerminalIcon,
  MovingCartIcon
} from '../ui/AnimatedIcons';

const courseVisualConfig = {
  'mern-stack': {
    primaryIcon: AnimatedCodeIcon,
    secondaryIcon: AnimatedDatabaseIcon,
    gradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    glow: 'shadow-[0_14px_34px_rgba(37,99,235,0.35)]',
    ring: 'border-blue-400/35',
    tag: 'MERN Stack'
  },
  'python-developer': {
    primaryIcon: AnimatedTerminalIcon,
    secondaryIcon: AnimatedCpuIcon,
    gradient: 'from-amber-500 via-orange-500 to-indigo-600',
    glow: 'shadow-[0_14px_34px_rgba(245,158,11,0.35)]',
    ring: 'border-amber-400/35',
    tag: 'Python & APIs'
  },
  'ui-ux-design': {
    primaryIcon: AnimatedPaletteIcon,
    secondaryIcon: AnimatedLayersIcon,
    gradient: 'from-fuchsia-600 via-pink-500 to-orange-400',
    glow: 'shadow-[0_14px_34px_rgba(236,72,153,0.35)]',
    ring: 'border-pink-400/35',
    tag: 'Figma & Systems'
  },
  'wordpress-developer': {
    primaryIcon: AnimatedBlocksIcon,
    secondaryIcon: MovingCartIcon,
    gradient: 'from-sky-600 via-blue-600 to-teal-500',
    glow: 'shadow-[0_14px_34px_rgba(2,132,199,0.35)]',
    ring: 'border-sky-400/35',
    tag: 'CMS & Commerce'
  },
  'ai-ml-agentic-developer': {
    primaryIcon: AnimatedBotIcon,
    secondaryIcon: AnimatedSparklesIcon,
    gradient: 'from-indigo-600 via-purple-600 to-teal-500',
    glow: 'shadow-[0_14px_34px_rgba(99,102,241,0.38)]',
    ring: 'border-indigo-400/40',
    tag: 'LLMs & RAG'
  }
};

export function CourseIconStage({ courseId, compact = false }) {
  const cfg = courseVisualConfig[courseId] || courseVisualConfig['mern-stack'];
  const PrimaryIcon = cfg.primaryIcon;
  const SecondaryIcon = cfg.secondaryIcon;

  return (
    <div
      className={`animate-stage-3d relative flex items-center justify-center ${
        compact ? 'gap-2.5 px-3.5 py-2' : 'gap-3.5 px-5 py-3.5'
      } rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border ${cfg.ring} shadow-[0_14px_30px_-10px_rgba(79,70,229,0.22)]`}
    >
      {/* Primary Glowing 3D Vector Badge */}
      <div
        className={`depth-3d-md animate-icon-3d ${
          compact ? 'w-9 h-9 rounded-lg' : 'w-12 h-12 rounded-2xl'
        } bg-gradient-to-br ${cfg.gradient} text-white flex items-center justify-center ${
          cfg.glow
        } group-hover:scale-110 transition-transform duration-300`}
      >
        <PrimaryIcon className={compact ? 'w-5 h-5' : 'w-7 h-7'} />
      </div>

      {/* Animated Flow Connector with Traveling Data Packet */}
      <div className="flex flex-col items-center gap-0.5 depth-3d-sm">
        <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-teal-300">
          {cfg.tag}
        </span>
        <div className="w-10 h-1 rounded-full bg-indigo-200/80 dark:bg-slate-700 relative overflow-hidden">
          <span className="absolute inset-y-0 left-0 w-4 rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-teal-400 animate-packet-flow" />
        </div>
      </div>

      {/* Secondary Glass Vector Badge */}
      <div
        className={`depth-3d-md animate-icon-3d ${
          compact ? 'w-9 h-9 rounded-lg' : 'w-12 h-12 rounded-2xl'
        } bg-indigo-50 dark:bg-slate-800 border border-indigo-200/80 dark:border-white/15 text-indigo-600 dark:text-teal-300 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300`}
      >
        <SecondaryIcon className={compact ? 'w-5 h-5' : 'w-7 h-7'} />
      </div>
    </div>
  );
}

export default function CourseCard({ course, index = 0, showTechnologies = true }) {
  const cfg = courseVisualConfig[course.id] || courseVisualConfig['mern-stack'];
  const floatClass = `animate-float-${(index % 4) + 1}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.28) }}
      viewport={{ once: true }}
      className="h-full"
    >
      <TiltCard intensity={7} className="h-full rounded-2xl">
        <div className="relative glass-card rounded-2xl h-full p-4 flex flex-col justify-between group hover:border-indigo-400/60 dark:hover:border-teal-400/50 hover:shadow-[0_18px_40px_-12px_rgba(79,70,229,0.28)]">
          <div
            className={`pointer-events-none absolute inset-x-5 top-0 h-0.5 rounded-full bg-gradient-to-r ${cfg.gradient} opacity-40 group-hover:opacity-100 transition-opacity`}
          />

          {/* Balanced 3D Icon Stage Header */}
          <div className="relative w-full h-32 rounded-xl overflow-hidden border border-indigo-100/80 dark:border-white/10 bg-gradient-to-br from-slate-50 via-indigo-50/70 to-teal-50/70 dark:from-[#0C1224] dark:via-[#111936] dark:to-[#0C1E28] flex items-center justify-center pt-7 pb-2.5 px-3">
            <div
              className="absolute inset-0 opacity-45 dark:opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(99, 102, 241, 0.22) 1px, transparent 1px)',
                backgroundSize: '14px 14px'
              }}
            />
            <div
              className={`absolute w-28 h-28 rounded-full bg-gradient-to-br ${cfg.gradient} opacity-20 blur-2xl pointer-events-none group-hover:opacity-35 transition-opacity`}
            />
            <div className="absolute w-32 h-32 rounded-full border border-dashed border-indigo-400/30 dark:border-teal-400/20 animate-spin-slow pointer-events-none" />

            <div className={`relative z-10 depth-3d-lg ${floatClass}`}>
              <CourseIconStage courseId={course.id} compact />
            </div>

            <span className="depth-3d-sm absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-white/90 dark:bg-slate-900/90 text-indigo-700 dark:text-teal-300 border border-indigo-200/70 dark:border-white/15 inline-flex items-center gap-1 shadow-sm">
              <BookOpen className="w-2.5 h-2.5" />
              {course.syllabus?.length || 4} Modules
            </span>

            <span className="depth-3d-sm absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-sm">
              {course.duration}
            </span>
          </div>

          {/* Card Content */}
          <div className="pt-3.5 flex-grow flex flex-col justify-between depth-3d-sm">
            <div>
              <h3 className="text-base font-extrabold text-gray-900 dark:text-white leading-tight mb-1.5 truncate group-hover:text-indigo-600 dark:group-hover:text-teal-400 transition-colors">
                {course.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 text-xs leading-snug mb-3 line-clamp-2">
                {course.shortDescription}
              </p>

              {showTechnologies && (
                <div className="mb-3.5 pt-2.5 border-t border-gray-200/70 dark:border-white/10">
                  <div className="flex flex-wrap gap-1">
                    {course.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-slate-100/90 dark:bg-slate-800/80 border border-gray-200/80 dark:border-white/10 text-[10px] font-semibold text-gray-700 dark:text-gray-200 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 pt-2.5 border-t border-gray-200/70 dark:border-white/10">
                <span className="text-[9.5px] font-bold text-indigo-600 dark:text-teal-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Call us: +91 93896 44165
                </span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  1-on-1 Mentor
                </span>
              </div>

              <Link
                to={`/courses/${course.slug}`}
                className="btn-sheen relative overflow-hidden w-full text-center inline-flex items-center justify-center gap-1.5 text-xs font-extrabold py-2.5 px-3.5 bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 text-white rounded-full shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
              >
                <span>View Syllabus &amp; Enrol</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
