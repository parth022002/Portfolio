import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  Compass,
  ArrowRight,
  MapPin,
  Sparkles,
  Building2,
  Layers,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { PORTFOLIO_DATA, JourneyItem } from '../data/portfolioData';

interface ExperienceSectionProps {
  onSelectProjectById?: (id: string) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onSelectProjectById
}) => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education' | 'all'>('experience');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const experienceItems = PORTFOLIO_DATA.journey.experience;
  const educationItems = PORTFOLIO_DATA.journey.education;

  let currentItems: JourneyItem[] = [];
  if (activeTab === 'experience') {
    currentItems = experienceItems;
  } else if (activeTab === 'education') {
    currentItems = educationItems;
  } else {
    currentItems = [
      experienceItems[0],
      educationItems[0],
      experienceItems[1],
      experienceItems[2],
      educationItems[1],
      educationItems[2]
    ];
  }

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderCompactCard = (item: JourneyItem, idx: number) => {
    const isExperience = item.type === 'experience';
    const isExpanded = Boolean(expandedIds[item.id]);
    const dotColor = isExperience ? 'bg-rose-400' : 'bg-sky-400';

    return (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, delay: Math.min(idx, 5) * 0.05 }}
        className={`relative p-4 sm:p-5 rounded-2xl bg-[#090E17]/85 border border-white/10 ${
          isExperience
            ? 'hover:border-rose-400/40 hover:shadow-[0_0_24px_rgba(251,113,133,0.12)]'
            : 'hover:border-sky-400/40 hover:shadow-[0_0_24px_rgba(56,189,248,0.12)]'
        } transition-all duration-300 shadow-lg backdrop-blur-md flex flex-col justify-between group`}
      >
        <div>
          {/* Top Timeline Connector Dot & Period Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div
              className={`font-mono font-semibold text-[11px] flex items-center gap-1.5 ${
                isExperience ? 'text-rose-400' : 'text-sky-400'
              }`}
            >
              <Calendar className="w-3 h-3" />
              <span>{item.period}</span>
            </div>

            {item.badge && (
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                  isExperience
                    ? 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                    : 'bg-sky-500/10 text-sky-300 border-sky-500/30'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${dotColor} animate-pulse`} />
                <span>{item.badge}</span>
              </span>
            )}
          </div>

          {/* Title & Organization */}
          <h4 className="text-base sm:text-lg font-extrabold text-white tracking-tight leading-snug">
            {item.title}
          </h4>
          <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs text-zinc-300 font-medium mb-2.5">
            <span className="inline-flex items-center gap-1 text-zinc-200 font-semibold">
              {isExperience ? (
                <Building2 className="w-3 h-3 text-rose-400/80 flex-shrink-0" />
              ) : (
                <GraduationCap className="w-3 h-3 text-sky-400/80 flex-shrink-0" />
              )}
              <span>{item.organization}</span>
            </span>
            {item.location && (
              <>
                <span className="text-zinc-600">·</span>
                <span className="inline-flex items-center gap-1 text-zinc-400 text-[11px]">
                  <MapPin className="w-2.5 h-2.5 text-zinc-500 flex-shrink-0" />
                  <span>{item.location}</span>
                </span>
              </>
            )}
          </div>

          {/* Concise Summary */}
          <p className={`text-zinc-300 text-xs leading-relaxed mb-3 ${isExpanded ? '' : 'line-clamp-2'}`}>
            {item.description}
          </p>

          {/* Expandable Key Achievements Drawer */}
          {item.highlights && item.highlights.length > 0 && (
            <div className="mb-3">
              <button
                type="button"
                onClick={() => toggleExpand(item.id)}
                className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <span>
                  {isExpanded ? 'Hide Highlights' : `Key Highlights (${item.highlights.length})`}
                </span>
                {isExpanded ? (
                  <ChevronUp className="w-3 h-3 text-sky-400" />
                ) : (
                  <ChevronDown className="w-3 h-3 text-sky-400" />
                )}
              </button>

              {isExpanded && (
                <ul className="space-y-1.5 pt-2 mt-2 border-t border-white/5">
                  {item.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="text-[11.5px] text-zinc-300 flex items-start gap-2 leading-relaxed">
                      <span className={`w-1.5 h-1.5 rounded-full ${dotColor} flex-shrink-0 mt-1.5`} />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Footer: Skills Chips & Inspect Project Button */}
        <div className="pt-2.5 border-t border-white/5 flex flex-col gap-2.5">
          <div className="flex flex-wrap gap-1">
            {item.skills.slice(0, isExpanded ? item.skills.length : 4).map((s, si) => (
              <span
                key={si}
                className="px-2 py-0.5 rounded-md bg-white/[0.04] text-zinc-300 font-mono text-[10px] border border-white/5"
              >
                {s}
              </span>
            ))}
            {!isExpanded && item.skills.length > 4 && (
              <span className="px-1.5 py-0.5 text-[10px] font-mono text-zinc-500">
                +{item.skills.length - 4}
              </span>
            )}
          </div>

          {item.relatedProjectId && onSelectProjectById && (
            <button
              onClick={() => onSelectProjectById(item.relatedProjectId!)}
              className={`self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-lg ${
                isExperience
                  ? 'bg-rose-500/10 hover:bg-rose-500 text-rose-300 hover:text-white border-rose-500/30'
                  : 'bg-sky-500/10 hover:bg-sky-500 text-sky-300 hover:text-white border-sky-500/30'
              } border text-[11px] font-semibold transition-all cursor-pointer`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Inspect Project</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <section id="journey" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5 relative">
      {/* Anchor alias to support both #journey and #experience */}
      <span id="experience" className="absolute -top-20 pointer-events-none" />

      {/* Compact Section Header & Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-xs font-semibold text-zinc-400 mb-2.5 shadow-md">
            <Compass className="w-3.5 h-3.5 text-rose-400 animate-spin-slow" />
            <span>Professional & Academic Trajectory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-sky-400 to-emerald-400">Journey</span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1.5 max-w-xl">
            Concise view of industry internships and engineering + analytics education.
          </p>
        </div>

        {/* Minimalist Segmented Control Pill Bar */}
        <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center p-1 rounded-2xl sm:rounded-full bg-zinc-900/90 border border-white/10 shadow-inner backdrop-blur-md self-start md:self-auto gap-1 sm:gap-0">
          <button
            onClick={() => setActiveTab('experience')}
            className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'experience'
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Experience (3)</span>
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'education'
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Education (3)</span>
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'all'
                ? 'bg-zinc-800 text-white shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>All (6)</span>
          </button>
        </div>
      </motion.div>

      {/* Sleek Compact Bento Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className={`grid gap-4 sm:gap-5 ${
            activeTab === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {currentItems.map((item, idx) => renderCompactCard(item, idx))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
