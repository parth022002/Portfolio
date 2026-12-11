import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ExternalLink, X, CheckCircle2, ChevronDown, ChevronUp, Search, Award, Star } from 'lucide-react';
import { PORTFOLIO_DATA, Certificate } from '../data/portfolioData';

interface CertificatesSectionProps {
  selectedCert?: Certificate | null;
  onSelectCert?: (cert: Certificate | null) => void;
  onInspectSkill?: (skillName: string) => void;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  selectedCert: controlledCert,
  onSelectCert,
  onInspectSkill,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activityFilter, setActivityFilter] = useState<'All' | 'Co-curricular' | 'Extra-curricular'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAll, setShowAll] = useState<boolean>(false);
  const [internalCert, setInternalCert] = useState<Certificate | null>(null);

  const selectedCert = controlledCert !== undefined ? controlledCert : internalCert;
  const setSelectedCert = (cert: Certificate | null) => {
    setInternalCert(cert);
    onSelectCert?.(cert);
  };

  const categories = useMemo(() => {
    const all = PORTFOLIO_DATA.certificates;
    return [
      { id: 'All', label: 'All Credentials', count: all.length },
      { id: 'High', label: '⭐ High Impact', count: all.filter((c) => c.importance === 'High').length },
      { id: 'AI & GenAI', label: 'AI & GenAI', count: all.filter((c) => c.category === 'AI & GenAI').length },
      { id: 'Product & Project Mgmt', label: 'Product & Project Mgmt', count: all.filter((c) => c.category === 'Product & Project Mgmt').length },
      { id: 'Data & BI Analytics', label: 'Data & BI Analytics', count: all.filter((c) => c.category === 'Data & BI Analytics').length },
      { id: 'Software Engineering', label: 'Software Engineering', count: all.filter((c) => c.category === 'Software Engineering').length },
      { id: 'Leadership & Extra-Curricular', label: 'Leadership & Extra-Curricular', count: all.filter((c) => c.category === 'Leadership & Extra-Curricular').length },
    ];
  }, []);

  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_DATA.certificates.filter((c) => {
      const matchesCat =
        activeCategory === 'All'
          ? true
          : activeCategory === 'High'
          ? c.importance === 'High'
          : c.category === activeCategory;

      const matchesActivity =
        activityFilter === 'All' ? true : c.activityType === activityFilter;

      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q));

      return matchesCat && matchesActivity && matchesSearch;
    });
  }, [activeCategory, activityFilter, searchQuery]);

  const initialCount = 3;
  const isSearching = searchQuery.trim().length > 0;
  const displayedCerts = showAll || isSearching ? filteredCerts : filteredCerts.slice(0, initialCount);
  const hasMore = !isSearching && filteredCerts.length > initialCount;

  // Close certificate modal on Escape key press
  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const getImportanceStyle = (importance: Certificate['importance']) => {
    switch (importance) {
      case 'High':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm shadow-amber-500/15';
      case 'Medium':
        return 'bg-sky-500/15 text-sky-300 border-sky-500/30';
      default:
        return 'bg-zinc-800/90 text-zinc-400 border-white/10';
    }
  };

  const getImportanceLabel = (importance: Certificate['importance']) => {
    switch (importance) {
      case 'High':
        return 'High Impact';
      case 'Medium':
        return 'Core';
      default:
        return 'Foundation';
    }
  };

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5 relative">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="flex flex-col gap-6 mb-10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-xs font-semibold text-zinc-400 mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{PORTFOLIO_DATA.certificates.length} Unique Verified Credentials • Ranked by Importance</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">Certifications</span>
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Deduplicated, importance-ranked credentials awarded by IBM, Microsoft, Google, Anthropic, PMI, Oracle, HackerRank, McKinsey, Tata, and Amazon Ads Academy — mapped directly to verified portfolio skills.
            </p>
          </div>

          {/* Search & Co-curricular / Extra-curricular Switch */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search IBM, Power BI, GenAI..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-zinc-900/90 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500/60 shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white text-sm"
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="inline-flex p-1 rounded-xl bg-zinc-900/90 border border-white/10 text-[11px] font-medium self-start sm:self-auto">
              {(['All', 'Co-curricular', 'Extra-curricular'] as const).map((act) => (
                <button
                  key={act}
                  onClick={() => {
                    setActivityFilter(act);
                    setShowAll(false);
                  }}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    activityFilter === act
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {act}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Pills with Live Counts */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setShowAll(false);
              }}
              className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25 scale-105'
                  : 'bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-white/5'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono leading-none ${
                  activeCategory === cat.id ? 'bg-sky-600/80 text-white' : 'bg-white/5 text-zinc-400'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid of Certificates with Staggered Scroll Animation */}
      {displayedCerts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCerts.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: Math.min(idx, 5) * 0.05 }}
              whileHover={{ y: -6, scale: 1.015 }}
              onClick={() => setSelectedCert(cert)}
              className="group cursor-pointer rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/80 border border-white/5 hover:border-sky-500/40 overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-sky-500/10"
            >
              <div className="relative aspect-[16/11] bg-zinc-950 overflow-hidden">
                <img
                  src={cert.img}
                  alt={cert.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/hero.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30 opacity-70" />

                {/* Top Left: Importance & Verified */}
                <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold backdrop-blur-md border flex items-center gap-1 ${getImportanceStyle(
                      cert.importance
                    )}`}
                  >
                    {cert.importance === 'High' && <Star className="w-2.5 h-2.5 fill-current" />}
                    <span>{getImportanceLabel(cert.importance)}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-black/80 backdrop-blur-md text-emerald-400 border border-emerald-500/20 flex items-center gap-1 shadow-md">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    <span>Verified</span>
                  </span>
                </div>

                {/* Top Right: Activity Type */}
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-mono bg-black/75 backdrop-blur-md text-zinc-300 border border-white/10">
                  {cert.activityType}
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-2.5 sm:space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-sky-400 font-semibold truncate">{cert.issuer}</span>
                    <span className="text-zinc-500 text-[10px] shrink-0">{cert.category}</span>
                  </div>
                  <h4 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors line-clamp-2">
                    {cert.title}
                  </h4>
                  {cert.description && (
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{cert.description}</p>
                  )}
                </div>

                {/* Interactive Skill Badges Linked to Evidence Inspector */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skills.slice(0, 4).map((skill, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectSkill?.(skill);
                      }}
                      title="Inspect matching projects & skill rank"
                      className="px-2 py-0.5 rounded text-[10px] bg-white/5 hover:bg-sky-500/20 text-zinc-300 hover:text-sky-300 border border-white/5 hover:border-sky-500/40 transition-colors cursor-pointer"
                    >
                      {skill}
                    </button>
                  ))}
                  {cert.skills.length > 4 && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-zinc-500">
                      +{cert.skills.length - 4}
                    </span>
                  )}
                </div>
              </div>

              <div className="px-5 pb-4 pt-2 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500">
                <span>{cert.date}</span>
                <span className="text-sky-400 group-hover:underline flex items-center gap-1">
                  <span>Inspect Proof</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="p-10 rounded-2xl border border-white/10 bg-zinc-900/40 text-center space-y-2">
          <Award className="w-8 h-8 text-zinc-500 mx-auto" />
          <p className="text-sm text-zinc-300 font-semibold">No credentials matched your filter.</p>
          <button
            onClick={() => {
              setActiveCategory('All');
              setActivityFilter('All');
              setSearchQuery('');
            }}
            className="text-xs text-sky-400 hover:underline cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      )}

      {/* Centered See More / Show Less Button */}
      {hasMore && (
        <div className="flex justify-center mt-12 sm:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <button
              onClick={() => {
                if (showAll) {
                  setShowAll(false);
                  document.getElementById('certificates')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setShowAll(true);
                }
              }}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-600 to-sky-500 hover:from-emerald-400 hover:via-teal-500 hover:to-sky-400 text-white font-bold text-sm transition-all duration-300 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer border border-emerald-400/40 group"
            >
              <span>{showAll ? 'Show Less (Top 3 Certificates)' : `See More Certificates (${filteredCerts.length - initialCount} Remaining)`}</span>
              {showAll ? (
                <ChevronUp className="w-4 h-4 text-white group-hover:-translate-y-0.5 transition-transform" />
              ) : (
                <ChevronDown className="w-4 h-4 text-white group-hover:translate-y-0.5 transition-transform" />
              )}
            </button>
          </motion.div>
        </div>
      )}

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#090D16] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] cursor-default"
          >
            <div className="p-3.5 sm:p-5 border-b border-white/10 flex items-start justify-between bg-zinc-950 gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-sky-400 font-semibold">{selectedCert.issuer}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getImportanceStyle(selectedCert.importance)}`}>
                    {selectedCert.importance} Importance
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-zinc-300 border border-white/10">
                    {selectedCert.category}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {selectedCert.activityType}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{selectedCert.title}</h3>
                {selectedCert.description && (
                  <p className="text-xs text-zinc-400 mt-1 max-w-xl leading-relaxed">{selectedCert.description}</p>
                )}
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white flex-shrink-0 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex items-center justify-center bg-black/60">
              <img
                src={selectedCert.img}
                alt={selectedCert.title}
                className="max-h-[62vh] w-auto object-contain rounded-lg shadow-xl"
              />
            </div>

            <div className="p-4 border-t border-white/10 bg-zinc-950 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-zinc-400 font-medium">Linked Portfolio Skills:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.skills.map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setSelectedCert(null);
                        onInspectSkill?.(s);
                      }}
                      className="px-2.5 py-0.5 rounded bg-white/5 hover:bg-sky-500/20 text-zinc-300 hover:text-sky-300 border border-white/10 hover:border-sky-500/40 font-mono text-[11px] transition-colors cursor-pointer"
                      title="Inspect evidence in Skills section"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
