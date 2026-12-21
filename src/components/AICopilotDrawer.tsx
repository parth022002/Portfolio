import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  X,
  Sparkles,
  Send,
  Bot,
  User,
  FileText,
  ArrowRight,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Volume2,
  Square,
  Mic,
  MicOff,
  Copy,
  Check,
  Award,
  Layers,
  Server
} from 'lucide-react';
import { Project } from '../data/portfolioData';
import {
  askParthCopilot,
  analyzeJobDescription,
  checkBackendHealth,
  ChatMessage,
  JDAnalysisOutput
} from '../services/aiService';
import { ParthAIAvatar } from './ParthAIAvatar';
import { AIMeshState } from './ParthAIMesh';
import { speechService } from '../services/speechService';
import { synthesizeHumanSpokenResponse } from '../services/spokenDialogueService';

interface AICopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  preloadedProject?: Project | null;
  onSelectProjectById?: (projectId: string) => void;
}

interface Message {
  sender: 'user' | 'ai';
  text: string;
  sourceLink?: { label: string; url: string };
  matchedProjectId?: string;
  suggestedFollowUps?: string[];
  providerUsed?: string;
  latencyMs?: number;
}

export const AICopilotDrawer: React.FC<AICopilotDrawerProps> = ({
  isOpen,
  onClose,
  preloadedProject,
  onSelectProjectById
}) => {
  const buildInitialGreeting = useCallback(
    (): Message => ({
      sender: 'ai',
      text: preloadedProject
        ? `Hello! I am Parth's Agentic RAG Copilot. What would you like to know about **${preloadedProject.title}**? I have indexed its end-to-end architecture, execution flow, business impact, and source repository.`
        : "Hi! I am Parth Ahuja's AI Copilot v3.5. I am trained across all **32 verified systems**, **95 importance-ranked certifications**, **100 ranked skills**, and my empirical FinTech research paper.\n\nAsk how any project works under the hood, explore follow-ups, or run the Job Description Matcher!",
      matchedProjectId: preloadedProject?.id,
      suggestedFollowUps: preloadedProject
        ? [
            `How does ${preloadedProject.title}'s architecture work end-to-end?`,
            `What measurable impact and metrics did ${preloadedProject.title} achieve?`,
            'How does this compare to MetricHawk and ProcuraX?'
          ]
        : [
            'How does OpsTrail AI work end-to-end?',
            'How does MetricHawk prevent A/B false positives?',
            'Show me all Level 1 Flagship projects'
          ],
      providerUsed: 'local-rag'
    }),
    [preloadedProject]
  );

  const [activeTab, setActiveTab] = useState<'chat' | 'jd-matcher'>('chat');
  const [messages, setMessages] = useState<Message[]>([buildInitialGreeting()]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [meshState, setMeshState] = useState<AIMeshState>('idle');
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [isVoiceMuted, setIsVoiceMuted] = useState<boolean>(false);
  const [activeSpeakingIdx, setActiveSpeakingIdx] = useState<number | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [isListeningMic, setIsListeningMic] = useState<boolean>(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(false);
  const [backendOnline, setBackendOnline] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync greeting when opened with a preloaded project + probe backend health
  useEffect(() => {
    if (!isOpen) return;
    if (preloadedProject) {
      setMessages([buildInitialGreeting()]);
    }
    checkBackendHealth().then((health) => {
      setBackendOnline(health.status === 'healthy');
    });
  }, [isOpen, preloadedProject, buildInitialGreeting]);

  // Detect Web Speech Recognition availability for hands-free questions
  useEffect(() => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setSpeechSupported(Boolean(SpeechRec));
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Lock body scroll when drawer is open and stop audio/mic on close
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
      speechService.stop();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors
        }
      }
      setIsListeningMic(false);
    };
  }, [isOpen]);

  const toggleVoiceMute = useCallback(() => {
    const nextMuted = !isVoiceMuted;
    setIsVoiceMuted(nextMuted);
    speechService.setMuted(nextMuted);
    if (nextMuted) {
      setMeshState('idle');
      setActiveSpeakingIdx(null);
    }
  }, [isVoiceMuted]);

  const handleSpeakMessage = useCallback(
    (text: string, idx: number) => {
      if (activeSpeakingIdx === idx) {
        speechService.stop();
        setActiveSpeakingIdx(null);
        setMeshState('idle');
        return;
      }

      speechService.stop();
      setActiveSpeakingIdx(idx);
      setMeshState('speaking');

      const humanSpokenParagraph = synthesizeHumanSpokenResponse(text, text);

      speechService.speak(humanSpokenParagraph, {
        onStart: () => {
          setMeshState('speaking');
          setActiveSpeakingIdx(idx);
        },
        onEnd: () => {
          setMeshState('idle');
          setActiveSpeakingIdx(null);
          setAudioLevel(0);
        },
        onError: () => {
          setMeshState('idle');
          setActiveSpeakingIdx(null);
          setAudioLevel(0);
        },
        onWaveUpdate: (level) => {
          setAudioLevel(level);
        }
      });
    },
    [activeSpeakingIdx]
  );

  const handlePlayExecutivePitch = useCallback(() => {
    const pitchText =
      "Hi! I am Parth Ahuja, a Full-Stack AI Engineer with an academic foundation in Business Analytics from JAGSoM. I specialize in building production-grade Agentic AI systems, process and product intelligence platforms, and CRAG workspaces like OpsTrail AI, MetricHawk, ProcuraX, KIVO, and ProctorShield. Across 32 verified software deployments and 95 industry certifications, I focus on scalable software architecture and measurable business impact. Feel free to ask me anything about how my projects work, my research, or hiring availability!";
    handleSpeakMessage(pitchText, -1);
  }, [handleSpeakMessage]);

  const handleCopyMessage = useCallback((text: string, idx: number) => {
    const cleanText = text.replace(/\*\*/g, '');
    navigator.clipboard
      ?.writeText(cleanText)
      .then(() => {
        setCopiedIdx(idx);
        setTimeout(() => setCopiedIdx(null), 1800);
      })
      .catch(() => {});
  }, []);

  const handleResetChat = useCallback(() => {
    speechService.stop();
    setActiveSpeakingIdx(null);
    setMeshState('idle');
    setAudioLevel(0);
    setMessages([buildInitialGreeting()]);
  }, [buildInitialGreeting]);

  // JD Matcher State
  const [jdText, setJdText] = useState('');
  const [isAnalyzingJD, setIsAnalyzingJD] = useState(false);
  const [jdResult, setJdResult] = useState<JDAnalysisOutput | null>(null);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const q = textToSend || input;
    if (!q.trim()) return;

    speechService.stop();
    setActiveSpeakingIdx(null);
    setMeshState('thinking');

    const userMsg: Message = { sender: 'user', text: q };
    const nextIdx = messages.length + 1;
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    try {
      const history: ChatMessage[] = messages
        .slice(-6)
        .map((m) => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.text
        }));

      const result = await askParthCopilot({
        query: q,
        chatHistory: history,
        preloadedProject
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: result.text,
          sourceLink: result.sourceLink,
          matchedProjectId: result.matchedProjectId,
          suggestedFollowUps: result.suggestedFollowUps,
          providerUsed: result.providerUsed,
          latencyMs: result.latencyMs
        }
      ]);

      const humanSpokenParagraph = synthesizeHumanSpokenResponse(q, result.text);

      if (!isVoiceMuted) {
        setMeshState('speaking');
        setActiveSpeakingIdx(nextIdx);
        speechService.speak(humanSpokenParagraph, {
          onStart: () => {
            setMeshState('speaking');
            setActiveSpeakingIdx(nextIdx);
          },
          onEnd: () => {
            setMeshState('idle');
            setActiveSpeakingIdx(null);
            setAudioLevel(0);
          },
          onError: () => {
            setMeshState('idle');
            setActiveSpeakingIdx(null);
            setAudioLevel(0);
          },
          onWaveUpdate: (level) => {
            setAudioLevel(level);
          }
        });
      } else {
        setMeshState('idle');
      }
    } catch (err) {
      console.error('RAG Copilot execution error:', err);
      setMeshState('idle');
      setActiveSpeakingIdx(null);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: "I encountered an issue retrieving that information. You can ask directly about how OpsTrail AI, MetricHawk, ProcuraX, KIVO, MarketScope, or any of my 32 systems work.",
          suggestedFollowUps: ['How does MetricHawk work?', 'How does ProcuraX work?', 'What are your core skills?']
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleVoiceMic = () => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) return;

    if (isListeningMic && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListeningMic(false);
      return;
    }

    speechService.stop();
    setActiveSpeakingIdx(null);

    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListeningMic(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript && transcript.trim()) {
        setInput(transcript.trim());
        setTimeout(() => handleSend(transcript.trim()), 120);
      }
    };
    recognition.onerror = () => setIsListeningMic(false);
    recognition.onend = () => setIsListeningMic(false);

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleAnalyzeJD = async () => {
    if (!jdText.trim()) return;
    setIsAnalyzingJD(true);
    try {
      const analysis = await analyzeJobDescription(jdText);
      setJdResult(analysis);
    } finally {
      setIsAnalyzingJD(false);
    }
  };

  // Helper to format text with bold & italic spans cleanly
  const formatText = (content: string) => {
    return content.split('\n').map((line, lineIdx) => {
      const parts = line.split(/(\*\*.*?\*\*|\*[^*]+\*)/g);
      return (
        <span key={lineIdx} className="block min-h-[1.25em]">
          {parts.map((part, partIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={partIdx} className="text-white font-semibold">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
              return (
                <em key={partIdx} className="text-sky-200 not-italic font-medium">
                  {part.slice(1, -1)}
                </em>
              );
            }
            return part;
          })}
        </span>
      );
    });
  };

  const getProviderLabel = (provider?: string) => {
    switch (provider) {
      case 'groq':
        return 'Groq Neural LLM';
      case 'openrouter':
        return 'OpenRouter LLM';
      case 'gemini':
        return 'Gemini AI';
      default:
        return 'Grounded RAG v3.5';
    }
  };

  return (
    <>
      {/* Floating Backdrop Scrim */}
      <div
        className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md transition-opacity"
        onClick={() => {
          speechService.stop();
          onClose();
        }}
        aria-hidden="true"
      />

      {/* Floating Spatial AI Window Frame */}
      <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-end p-0 sm:p-4 md:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Parth AI Copilot"
          className="pointer-events-auto w-full sm:max-w-lg md:max-w-xl h-full sm:h-[94vh] sm:rounded-3xl bg-[#090D16]/92 backdrop-blur-3xl border-0 sm:border border-white/15 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(56,189,248,0.15)] flex flex-col overflow-hidden animate-slide-left relative"
        >
          {/* Ambient Top Iridescent Edge Glow */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-indigo-500 pointer-events-none" />

          {/* Frosted Glass Header */}
          <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-zinc-950/60 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20 ring-1 ring-white/20">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5 tracking-tight">
                  <span>Parth AI Copilot</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                  {backendOnline && (
                    <span className="hidden xs:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-300">
                      <Server className="w-2.5 h-2.5" />
                      API LIVE
                    </span>
                  )}
                </h3>
                <span className="text-[11px] text-zinc-400 font-mono flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                  <span>32 Systems • 95 Certs • Hybrid RAG 3.5</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleResetChat}
                aria-label="Reset conversation"
                title="Start fresh conversation"
                className="p-2 rounded-xl text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all active:scale-95 cursor-pointer shadow-sm"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  speechService.stop();
                  onClose();
                }}
                aria-label="Close copilot"
                className="p-2 rounded-xl text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all active:scale-95 cursor-pointer shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mode Tabs: Chat vs JD Matcher */}
          <div className="px-5 border-b border-white/10 bg-zinc-950/40 backdrop-blur-md flex gap-4 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('chat')}
              className={`py-2.5 border-b-2 transition-all cursor-pointer ${
                activeTab === 'chat'
                  ? 'border-sky-400 text-sky-300 font-bold'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Conversational Q&A
            </button>
            <button
              onClick={() => setActiveTab('jd-matcher')}
              className={`py-2.5 border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'jd-matcher'
                  ? 'border-indigo-400 text-indigo-300 font-bold'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Job Description Matcher</span>
            </button>
          </div>

          {/* Body */}
          {activeTab === 'chat' ? (
            <div className="flex-1 flex flex-col overflow-hidden relative">
              {/* Messages List */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col gap-1.5 ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div className={`flex gap-2.5 max-w-[92%] ${m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      {m.sender === 'ai' ? (
                        <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-indigo-900/80 to-purple-900/80 text-sky-300 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md border border-white/10">
                          <Bot className="w-4 h-4 text-sky-400" />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-sky-600 to-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md border border-white/20">
                          <User className="w-4 h-4" />
                        </div>
                      )}

                      <div
                        className={`p-4 rounded-2xl leading-relaxed text-xs shadow-xl transition-all ${
                          m.sender === 'user'
                            ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-br-none shadow-sky-600/20'
                            : 'bg-[#101524]/85 backdrop-blur-xl border border-white/10 text-zinc-200 rounded-bl-none shadow-black/40'
                        }`}
                      >
                        {m.sender === 'ai' && (
                          <div className="mb-2 flex items-center justify-between gap-2 text-[10px] font-mono text-zinc-500">
                            <span className="text-emerald-400/90 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              {getProviderLabel(m.providerUsed)}
                            </span>
                            {typeof m.latencyMs === 'number' && <span>{m.latencyMs}ms</span>}
                          </div>
                        )}

                        <div className="space-y-1">{formatText(m.text)}</div>

                        {/* Actions: Listen + Copy + Interactive Project Modal + External Source */}
                        {m.sender === 'ai' && (
                          <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <button
                                onClick={() => handleSpeakMessage(m.text, idx)}
                                aria-label={activeSpeakingIdx === idx ? 'Stop voice' : 'Listen to response'}
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono transition-all cursor-pointer shadow-sm active:scale-95 ${
                                  activeSpeakingIdx === idx
                                    ? 'bg-sky-500/25 text-sky-300 border border-sky-400/50 shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                                    : 'bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10'
                                }`}
                              >
                                {activeSpeakingIdx === idx ? (
                                  <>
                                    <Square className="w-3 h-3 fill-current text-sky-400" />
                                    <span>Stop</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="w-3.5 h-3.5 text-sky-400" />
                                    <span>Listen</span>
                                  </>
                                )}
                              </button>

                              <button
                                onClick={() => handleCopyMessage(m.text, idx)}
                                aria-label="Copy response"
                                title="Copy response"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 transition-all cursor-pointer"
                              >
                                {copiedIdx === idx ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-400" />
                                    <span className="text-emerald-400">Copied</span>
                                  </>
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>

                              {m.matchedProjectId && onSelectProjectById && (
                                <button
                                  onClick={() => {
                                    speechService.stop();
                                    onSelectProjectById(m.matchedProjectId!);
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-indigo-500/20 hover:bg-indigo-500/35 text-indigo-300 hover:text-white border border-indigo-400/35 transition-all cursor-pointer active:scale-95"
                                >
                                  <Layers className="w-3 h-3" />
                                  <span>Case Study</span>
                                </button>
                              )}
                            </div>

                            {m.sourceLink && (
                              <a
                                href={m.sourceLink.url}
                                target={m.sourceLink.url.startsWith('#') ? undefined : '_blank'}
                                rel={m.sourceLink.url.startsWith('#') ? undefined : 'noreferrer'}
                                onClick={() => {
                                  if (m.sourceLink?.url.startsWith('#')) {
                                    speechService.stop();
                                    onClose();
                                  }
                                }}
                                className="inline-flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 font-semibold transition-colors ml-auto"
                              >
                                <span>{m.sourceLink.label}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Interactive Suggested Follow-Up Chips on latest AI response */}
                    {m.sender === 'ai' &&
                      idx === messages.length - 1 &&
                      m.suggestedFollowUps &&
                      m.suggestedFollowUps.length > 0 && (
                        <div className="pl-9 flex flex-wrap gap-1.5 pt-1 max-w-[92%]">
                          {m.suggestedFollowUps.map((f, fIdx) => (
                            <button
                              key={fIdx}
                              onClick={() => handleSend(f)}
                              className="px-2.5 py-1 rounded-full bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/25 hover:border-sky-400/50 text-sky-300 hover:text-white text-[10.5px] font-medium transition-all cursor-pointer active:scale-95 text-left"
                            >
                              ↳ {f}
                            </button>
                          ))}
                        </div>
                      )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-2.5 items-center pl-1 text-zinc-400 text-xs font-mono">
                    <div className="w-7 h-7 rounded-xl bg-violet-900/60 text-violet-300 flex items-center justify-center border border-white/10">
                      <Bot className="w-4 h-4 animate-spin-slow text-sky-400" />
                    </div>
                    <span className="flex items-center gap-1 text-[11px]">
                      <span>Querying hybrid backend across 32 systems & 95 certs</span>
                      <span className="animate-pulse">...</span>
                    </span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Modern Capability Chips */}
              <div className="px-4 py-1.5 flex items-center gap-2 overflow-x-auto no-scrollbar mask-fade-edges">
                {[
                  { label: '🛤️ How OpsTrail AI Works', prompt: 'How does OpsTrail AI work end-to-end?' },
                  { label: '🦅 How MetricHawk Works', prompt: 'How does MetricHawk work end-to-end?' },
                  { label: '🧬 How KIVO CRAG Works', prompt: 'How does KIVO Intelligence Platform work and enforce RLS security?' },
                  { label: '⚡ How ProcuraX Works', prompt: 'How does ProcuraX work and what architecture does it use?' },
                  { label: '🏆 95 Certs & Power BI', prompt: 'Walk me through your IBM, Microsoft Power BI PL-300, Deloitte, and Anthropic certifications' },
                  { label: '📊 AI Research Paper', prompt: 'Explain your empirical research paper on AI advisory adoption' },
                  { label: '💼 Why Hire Parth?', prompt: 'Why hire Parth Ahuja as a Full-Stack AI Engineer?' }
                ].map((chip, cIdx) => (
                  <button
                    key={cIdx}
                    onClick={() => handleSend(chip.prompt)}
                    className="px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-zinc-300 hover:text-white text-[11px] font-mono whitespace-nowrap transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm flex items-center gap-1 flex-shrink-0"
                  >
                    <span>{chip.label}</span>
                  </button>
                ))}
              </div>

              {/* Spatial Floating Holographic AI Presenter Dock */}
              <ParthAIAvatar
                state={meshState}
                audioLevel={audioLevel}
                isMuted={isVoiceMuted}
                onToggleMute={toggleVoiceMute}
                onPlayExecutivePitch={handlePlayExecutivePitch}
                onStopSpeech={() => {
                  speechService.stop();
                  setMeshState('idle');
                  setActiveSpeakingIdx(null);
                }}
              />

              {/* Floating Frosted Glass Input Console with Voice Input Mic */}
              <div className="p-3.5 bg-zinc-950/40 backdrop-blur-xl border-t border-white/10 flex gap-2">
                {speechSupported && (
                  <button
                    type="button"
                    onClick={toggleVoiceMic}
                    aria-label={isListeningMic ? 'Stop voice input' : 'Ask via microphone'}
                    title={isListeningMic ? 'Listening... Click to stop' : 'Speak your question'}
                    className={`px-3.5 py-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-center ${
                      isListeningMic
                        ? 'bg-rose-500/25 border-rose-400 text-rose-300 animate-pulse shadow-[0_0_15px_rgba(244,63,94,0.35)]'
                        : 'bg-zinc-900/70 hover:bg-zinc-800 border-white/10 text-zinc-400 hover:text-sky-300'
                    }`}
                  >
                    {isListeningMic ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                )}

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={isListeningMic ? 'Listening to your voice...' : 'Ask how any project works, skills, or certs...'}
                  className="flex-1 px-4 py-3 rounded-2xl bg-zinc-900/60 backdrop-blur-2xl border border-white/10 text-xs text-white placeholder-zinc-400 focus:outline-none focus:border-sky-400/80 focus:ring-1 focus:ring-sky-400/50 transition-all"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  className="px-4 py-3 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-600 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-40 text-white transition-all shadow-lg shadow-sky-500/25 active:scale-95 cursor-pointer flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Backend-Connected Dynamic JD Matcher Tab */
            <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-sky-950/20 border border-sky-500/20 text-zinc-300 space-y-1.5 backdrop-blur-md">
                <div className="font-bold text-sky-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Recruiter Role Alignment & Evidence Engine</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Paste any Job Description to evaluate role fit across Parth's 100 ranked skills, 32 systems, and 95 verified credentials.
                </p>
              </div>

              <textarea
                rows={6}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste Job Description here (e.g., Product Analyst / Business Analyst / AI Engineer with Python, SQL, Power BI, A/B experimentation, FastAPI, Next.js, LangGraph...)"
                className="w-full p-3.5 rounded-2xl bg-zinc-900/60 backdrop-blur-xl border border-white/10 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/50"
              />

              <button
                onClick={handleAnalyzeJD}
                disabled={isAnalyzingJD || !jdText.trim()}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-50 text-white font-semibold transition-all shadow-lg shadow-sky-500/20 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <Sparkles className={`w-4 h-4 ${isAnalyzingJD ? 'animate-spin' : ''}`} />
                <span>{isAnalyzingJD ? 'Evaluating Fit Across 32 Systems...' : 'Analyze Role Fit & Evidence'}</span>
              </button>

              {jdResult && (
                <div className="p-4 rounded-2xl bg-zinc-900/60 backdrop-blur-xl border border-emerald-500/30 space-y-3.5 animate-fade-in shadow-xl">
                  <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <span className="font-mono text-zinc-400">Role Alignment Score</span>
                    <span className="text-xl font-bold font-mono text-emerald-400">{jdResult.score}%</span>
                  </div>

                  {/* AI Executive Alignment Summary */}
                  <p className="text-[11.5px] text-zinc-200 leading-relaxed bg-white/[0.03] p-3 rounded-xl border border-white/5">
                    {jdResult.executiveSummary}
                  </p>

                  <div>
                    <span className="text-[11px] font-mono text-zinc-400 block mb-1.5">Matched Competencies:</span>
                    <div className="flex flex-wrap gap-1">
                      {jdResult.matchedSkills.map((s, i) => (
                        <span key={i} className="px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 font-mono text-[10px] border border-emerald-500/30">
                          ✓ {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-mono text-zinc-400 block mb-1.5">Top Matching Projects (Click to Inspect):</span>
                    <div className="space-y-1.5">
                      {jdResult.recommendedProjects.map((p, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => onSelectProjectById?.(p.id)}
                          className="w-full text-left p-2.5 rounded-xl bg-black/35 hover:bg-sky-500/10 border border-white/5 hover:border-sky-400/35 text-zinc-200 text-[11px] space-y-0.5 transition-all cursor-pointer group"
                        >
                          <div className="flex items-center justify-between gap-1.5 font-semibold text-white group-hover:text-sky-300">
                            <span className="flex items-center gap-1.5">
                              <ArrowRight className="w-3 h-3 text-sky-400 shrink-0" />
                              <span>{p.title}</span>
                            </span>
                            <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 shrink-0" />
                          </div>
                          <div className="pl-4.5 text-[10px] text-zinc-400 font-mono">{p.reason}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-mono text-zinc-400 block mb-1.5">Matching Verified Credentials:</span>
                    <div className="space-y-1.5">
                      {jdResult.recommendedCerts.map((c, i) => (
                        <div key={i} className="flex items-center justify-between gap-2 text-[11px] text-zinc-300">
                          <span className="flex items-center gap-1.5 truncate">
                            <Award className="w-3 h-3 text-amber-400 shrink-0" />
                            <span className="truncate">{c.title}</span>
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500 shrink-0">{c.issuer}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
