import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { ThreeUIEnergyOrbCore } from './ThreeUIWrappers';

interface FloatingAIButtonProps {
  onClick: () => void;
}

const ROTATING_PROMPTS = [
  { icon: '✨', text: 'Ask Parth AI' },
  { icon: '🛤️', text: 'OpsTrail AI' },
  { icon: '🦅', text: 'MetricHawk AI' },
  { icon: '🧬', text: 'KIVO CRAG AI' },
  { icon: '🏆', text: '95 Credentials' },
];

export const FloatingAIButton: React.FC<FloatingAIButtonProps> = ({ onClick }) => {
  const [promptIndex, setPromptIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % ROTATING_PROMPTS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const currentPrompt = ROTATING_PROMPTS[promptIndex];

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-none">
      {/* Compact, Glassmorphic Speech Bubble Callout */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.45 }}
        onClick={onClick}
        className="pointer-events-auto cursor-pointer select-none relative group/prompt"
      >
        <div className="pl-3 pr-2 py-1.5 rounded-full bg-[#090E1A]/90 hover:bg-[#111829] border border-sky-400/35 hover:border-sky-300/70 text-zinc-100 text-xs shadow-[0_8px_28px_rgba(0,0,0,0.6),0_0_18px_rgba(56,189,248,0.2)] backdrop-blur-xl flex items-center gap-2 transition-all duration-300 hover:scale-105 active:scale-95">
          {/* Live Online Pulse */}
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_6px_#34d399]" />
          </span>

          {/* Crisp Short Rotating Text (Zero Truncation) */}
          <div className="h-4 overflow-hidden relative flex items-center min-w-[106px] sm:min-w-[116px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={promptIndex}
                initial={{ opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -7 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-1.5 font-semibold text-white text-[11px] sm:text-xs whitespace-nowrap"
              >
                <span>{currentPrompt.icon}</span>
                <span className="bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-transparent">
                  {currentPrompt.text}
                </span>
              </motion.span>
            </AnimatePresence>
          </div>

          <span className="inline-flex items-center gap-0.5 text-[10px] font-mono text-white font-bold uppercase tracking-wider bg-gradient-to-r from-sky-500/80 to-indigo-500/80 px-2 py-0.5 rounded-full shadow-sm">
            <span>Ask</span>
            <ArrowRight className="w-2.5 h-2.5 group-hover/prompt:translate-x-0.5 transition-transform" />
          </span>
        </div>

        {/* Speech bubble pointer aligned with round orb */}
        <div className="w-2.5 h-2.5 bg-[#090E1A] border-r border-b border-sky-400/35 rotate-45 absolute -bottom-1.5 right-6 pointer-events-none group-hover/prompt:border-sky-300/70 transition-colors" />
      </motion.div>

      {/* Main Round Floating AI Button with Multi-Tier Orbit Animations */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 6 }}
        whileTap={{ scale: 0.9 }}
        onClick={onClick}
        aria-label="Open Parth AI Copilot"
        title="Open Parth AI Copilot"
        className="pointer-events-auto relative w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center cursor-pointer group shadow-[0_10px_30px_rgba(0,0,0,0.6),0_0_25px_rgba(99,102,241,0.35)] hover:shadow-[0_0_35px_rgba(56,189,248,0.6)] transition-all duration-300"
      >
        {/* 1. Concentric Acoustic Radar Ping */}
        <span className="absolute -inset-2 rounded-full border border-sky-400/30 animate-ping opacity-60 pointer-events-none duration-1000" />
        <span className="absolute -inset-1 rounded-full bg-indigo-500/25 blur-sm animate-pulse pointer-events-none" />

        {/* 2. Continuous 360° Chromatic Light Aura Ring */}
        <div
          className="absolute -inset-1 rounded-full pointer-events-none transition-all duration-500 opacity-80 group-hover:opacity-100"
          style={{
            background: 'conic-gradient(from 0deg, #38bdf8, #818cf8, #c084fc, #f472b6, #38bdf8)',
            animation: 'spin 4s linear infinite',
            filter: 'blur(3px)'
          }}
        />

        {/* 3. Orbiting Satellite Micro-Star */}
        <div
          className="absolute -inset-1.5 pointer-events-none"
          style={{ animation: 'spin 3s linear infinite' }}
        >
          <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sky-300 shadow-[0_0_10px_#38bdf8] border border-white" />
        </div>

        {/* 4. Glassmorphic Core Container with Live ThreeUI Energy Orb */}
        <div className="relative w-full h-full rounded-full bg-gradient-to-tr from-violet-600 via-indigo-600 to-sky-500 p-[2px] flex items-center justify-center shadow-inner overflow-hidden">
          {/* Inner holographic dark gradient backdrop */}
          <div className="w-full h-full rounded-full bg-[#0c101d] flex items-center justify-center relative group-hover:bg-[#11172a] transition-colors overflow-hidden">
            {/* ThreeUI GLSL Plasma Energy Orb Core */}
            <ThreeUIEnergyOrbCore
              className="absolute inset-0 scale-150 opacity-85"
              hue={195}
              speed={1.25}
              scale={1.1}
              opacity={0.9}
            />

            {/* Ambient center flare */}
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 via-indigo-500/15 to-sky-400/25 blur-sm pointer-events-none" />

            {/* AI Sparkles Logo Icon */}
            <Sparkles className="relative z-10 w-6 h-6 text-white transition-colors duration-300 animate-spin-slow drop-shadow-[0_0_10px_rgba(56,189,248,0.85)]" />

            {/* Subtle holographic scanline */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.28)_51%)] bg-[size:100%_3px] pointer-events-none opacity-20" />
          </div>
        </div>

        {/* 5. Live Online Status Jewel on Top-Right */}
        <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#090D16] shadow-[0_0_8px_#34d399] animate-pulse" />
      </motion.button>
    </div>
  );
};
