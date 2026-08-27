'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Send,
  Sparkles,
  Key,
  Building2,
  Minimize2,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Zap,
  Phone,
  Star,
  UserCheck
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

// Agent Data Model
export interface AgentData {
  name: string;
  agency: string;
  phone: string;
  rating: string;
}

// Extended Chat Message Interface
export interface CustomChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestions?: string[];
  agents?: AgentData[];
}

// Clean Rich-Text Parser
const FormattedMessage: React.FC<{ text: string; isUser: boolean }> = ({ text, isUser }) => {
  if (isUser) {
    return <p className="text-white text-xs leading-relaxed font-medium">{text}</p>;
  }

  const paragraphs = text.split('\n\n');

  return (
    <div className="space-y-2.5 text-xs text-slate-800 leading-relaxed">
      {paragraphs.map((p, pIdx) => {
        const isHeader =
          p.startsWith('### ') ||
          p.startsWith('## ') ||
          p.startsWith('⚖️') ||
          p.startsWith('🏛️') ||
          p.startsWith('🍕') ||
          p.startsWith('🍔') ||
          p.startsWith('🌴') ||
          p.startsWith('🏔️') ||
          p.startsWith('📈') ||
          p.startsWith('📊') ||
          p.startsWith('📐') ||
          p.startsWith('🏰') ||
          p.startsWith('🍲');
        const lines = p.split('\n');

        return (
          <div key={pIdx} className="space-y-1">
            {lines.map((line, lIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return null;

              const isBullet = trimmed.startsWith('• ') || trimmed.startsWith('- ') || /^\d+\.\s/.test(trimmed);
              const cleanLine = isBullet
                ? trimmed.replace(/^[•\-]\s*/, '').replace(/^\d+\.\s*/, '')
                : trimmed.replace(/^#{1,4}\s*/, '');

              const renderInlineFormatted = (content: string) => {
                const parts = content.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
                return parts.map((part, i) => {
                  if (
                    (part.startsWith('**') && part.endsWith('**')) ||
                    (part.startsWith('*') && part.endsWith('*') && part.length > 2)
                  ) {
                    const boldText = part.replace(/\*/g, '').trim();
                    return (
                      <strong
                        key={i}
                        className="font-extrabold text-slate-900 bg-teal-50/90 px-1 py-0.5 rounded text-[11px] text-teal-900 border border-teal-100 inline-block my-0.5"
                      >
                        {boldText}
                      </strong>
                    );
                  }
                  return part.replace(/\*/g, '');
                });
              };

              if (isBullet) {
                return (
                  <div key={lIdx} className="flex items-start gap-2 text-[11px] pl-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600 flex-shrink-0 mt-1.5" />
                    <span className="flex-1 text-slate-700 leading-relaxed">
                      {renderInlineFormatted(cleanLine)}
                    </span>
                  </div>
                );
              }

              if (isHeader && lIdx === 0) {
                return (
                  <h4
                    key={lIdx}
                    className="font-extrabold text-slate-900 text-xs tracking-tight text-teal-900 flex items-center gap-1.5 pb-0.5 border-b border-teal-100/60"
                  >
                    {renderInlineFormatted(cleanLine)}
                  </h4>
                );
              }

              return (
                <p key={lIdx} className="text-slate-700 leading-relaxed">
                  {renderInlineFormatted(cleanLine)}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

// Cute Futuristic 3D-styled Robot Character
const RobotAvatar: React.FC<{ size?: 'sm' | 'md' | 'lg'; isBlinking?: boolean }> = ({
  size = 'md',
  isBlinking = false
}) => {
  const dim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12';

  return (
    <div className={`relative ${dim} flex items-center justify-center select-none flex-shrink-0`}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-md overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="robotBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="40%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#115e59" />
          </linearGradient>
          <linearGradient id="visorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
          <linearGradient id="earGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="60%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#0891b2" />
          </radialGradient>
        </defs>

        <line x1="50" y1="20" x2="50" y2="8" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="7" r="5.5" fill="#34d399" className="animate-pulse" />
        <circle cx="50" cy="7" r="2.5" fill="#ffffff" />

        <rect x="12" y="38" width="6" height="24" rx="3" fill="url(#earGrad)" stroke="#0f766e" strokeWidth="1.5" />
        <circle cx="15" cy="50" r="2" fill="#67e8f9" />

        <rect x="82" y="38" width="6" height="24" rx="3" fill="url(#earGrad)" stroke="#0f766e" strokeWidth="1.5" />
        <circle cx="85" cy="50" r="2" fill="#67e8f9" />

        <rect
          x="18"
          y="20"
          width="64"
          height="60"
          rx="18"
          fill="url(#robotBodyGrad)"
          stroke="#5eead4"
          strokeWidth="2"
        />

        <path
          d="M 26 24 Q 50 20 74 24"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.6"
        />

        <rect x="25" y="32" width="50" height="36" rx="10" fill="url(#visorGrad)" stroke="#1e293b" strokeWidth="1.5" />

        <circle
          cx="39"
          cy="48"
          r={isBlinking ? '1.5' : '5'}
          fill="url(#eyeGlow)"
          className="transition-all duration-150"
        />
        {!isBlinking && <circle cx="37.5" cy="46.5" r="1.5" fill="#ffffff" />}

        <circle
          cx="61"
          cy="48"
          r={isBlinking ? '1.5' : '5'}
          fill="url(#eyeGlow)"
          className="transition-all duration-150"
        />
        {!isBlinking && <circle cx="59.5" cy="46.5" r="1.5" fill="#ffffff" />}

        <path
          d="M 43 59 Q 50 64 57 59"
          stroke="#2dd4bf"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        <circle cx="31" cy="56" r="2.5" fill="#f43f5e" opacity="0.6" />
        <circle cx="69" cy="56" r="2.5" fill="#f43f5e" opacity="0.6" />
      </svg>
    </div>
  );
};

export const GeminiChatbot: React.FC = () => {
  const { geminiApiKey, setGeminiApiKey, isGeminiKeyConfigured, openModal } = useApp();

  const [initialWelcomePopup, setInitialWelcomePopup] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [customKeyInput, setCustomKeyInput] = useState('');
  const [isBlinking, setIsBlinking] = useState(false);

  const [messages, setMessages] = useState<CustomChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: 'Assalam-o-Alaikum! 🤖 I am UrbanVista’s AI Real Estate Robot Advisor.\n\nI can compare **Lahore vs Multan**, analyze **Margalla Vista Islamabad**, explain **20/80 milestone plans**, and connect you with **Verified Agents**.\n\nAap kis project ya city ke agents ki details chahte hain?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        'Multan Agents',
        'Lahore DHA Agents',
        'Explore Margalla Vista Islamabad',
        'Explain 20/80 developer milestone plan'
      ]
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 3000);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    setInitialWelcomePopup(true);
    const timer = setTimeout(() => {
      setInitialWelcomePopup(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isChatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [messages, isChatOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMsg: CustomChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          userApiKey: geminiApiKey
        })
      });

      const data = await response.json();

      if (data.reply) {
        const assistantMsg: CustomChatMessage = {
          id: 'ast-' + Date.now(),
          sender: 'assistant',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestions: data.suggestions || [],
          agents: data.agents || [] // AGENTS ARRAY CAPTURED HERE
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        throw new Error(data.error || 'Failed response');
      }
    } catch (err: any) {
      const fallbackMsg: CustomChatMessage = {
        id: 'ast-' + Date.now(),
        sender: 'assistant',
        text: '🤖 UrbanVista AI Robot: Islamabad, Lahore, Multan, and Karachi markets are showing strong double-digit growth. Would you like to inspect our 20/80 milestone plans or connect with a verified agent?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: [
          'Multan Agents',
          'Lahore Agents',
          'Calculate 5-year ROI'
        ]
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (customKeyInput.trim()) {
      setGeminiApiKey(customKeyInput.trim());
      setShowKeyInput(false);
      setCustomKeyInput('');
      inputRef.current?.focus();
    }
  };

  return (
    <>
      {/* 1. INITIAL WEBSITE LOAD WELCOME POPUP */}
      {initialWelcomePopup && !isChatOpen && (
        <div className="fixed bottom-8 right-6 md:right-10 z-50 animate-slide-up duration-500">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-2xl border-2 border-teal-500/50 max-w-sm flex items-start gap-4 ring-4 ring-teal-500/20">
            <div className="relative flex-shrink-0 animate-float-bob">
              <RobotAvatar size="md" isBlinking={isBlinking} />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full ring-2 ring-white animate-ping" />
            </div>

            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-100 px-2 py-0.5 rounded-md">
                  AI Real Estate Robot
                </span>
                <span className="text-[10px] text-teal-600 font-bold">2s Welcome</span>
              </div>

              <h4 className="text-xs font-black text-slate-900 leading-snug">
                Assalam-o-Alaikum! 🤖
              </h4>

              <p className="text-[11px] text-slate-600 leading-tight">
                Ask me to compare Lahore vs Multan, Margalla Vista, 20/80 plans & ROI simulations!
              </p>

              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 animate-progress-2s" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. THE ROBOT-SHAPED FLOATING SIDE BUTTON */}
      {!isChatOpen && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
          <button
            onClick={() => {
              setIsChatOpen(true);
              setInitialWelcomePopup(false);
              setUnreadCount(0);
            }}
            className="group relative flex items-center gap-3 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white p-2 sm:px-4 sm:py-3 rounded-full shadow-2xl hover:shadow-teal-600/50 hover:scale-105 transition-all duration-300 border-2 border-teal-500/60 animate-robot-pulse"
            title="Open AI Real Estate Robot Advisor"
          >
            <div className="relative animate-float-bob">
              <RobotAvatar size="sm" isBlinking={isBlinking} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full ring-2 ring-slate-900 animate-pulse" />
            </div>

            <div className="text-left hidden sm:block">
              <div className="text-xs font-black tracking-tight flex items-center gap-1 text-white">
                UrbanVista AI Robot
                <Sparkles className="w-3 h-3 text-teal-400" />
              </div>
              <div className="text-[10px] text-teal-300 font-medium">
                {isGeminiKeyConfigured ? 'Gemini 1.5 Active' : 'Ask Any Question or Project ROI'}
              </div>
            </div>

            {unreadCount > 0 && (
              <span className="w-5 h-5 bg-teal-400 text-slate-950 text-[10px] font-black rounded-full flex items-center justify-center shadow-md">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      )}

      {/* 3. EXPANDED ROBOT CHAT MODAL */}
      {isChatOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[440px] h-[600px] bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden animate-slide-up duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 p-4 text-white flex items-center justify-between border-b border-teal-800/40">
            <div className="flex items-center gap-3">
              <div className="relative animate-float-bob">
                <RobotAvatar size="sm" isBlinking={isBlinking} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full ring-2 ring-slate-900 animate-pulse" />
              </div>

              <div>
                <h3 className="font-extrabold text-sm flex items-center gap-1.5 text-white">
                  UrbanVista AI Robot Advisor
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </h3>
                <div className="text-[10px] text-teal-300 flex items-center gap-1 font-semibold">
                  <Cpu className="w-3 h-3 text-cyan-400" />
                  <span>
                    {isGeminiKeyConfigured ? 'Google Gemini 1.5 Connected' : 'Pakistan Real Estate AI Engine'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowKeyInput(!showKeyInput)}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  isGeminiKeyConfigured
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                    : 'bg-amber-950 text-amber-300 border border-amber-700'
                }`}
                title="Configure Gemini API Key"
              >
                <Key className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[10px]">
                  {isGeminiKeyConfigured ? 'Key Set' : 'Paste Key'}
                </span>
              </button>

              <button
                onClick={() => setIsChatOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors"
                title="Minimize robot"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Gemini API Key Quick Input Bar */}
          {showKeyInput && (
            <div className="bg-slate-900 p-3.5 text-white border-b border-slate-800 text-xs space-y-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
                <span className="flex items-center gap-1 text-teal-400">
                  <Key className="w-3 h-3" />
                  Paste Google Gemini API Key:
                </span>
                <span className="text-[10px] text-slate-500">Gemini 1.5 Flash / Pro</span>
              </div>
              <form onSubmit={handleSaveKey} className="flex gap-2">
                <input
                  type="password"
                  placeholder="AIzaSy..."
                  value={customKeyInput}
                  onChange={(e) => setCustomKeyInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-teal-500 font-mono"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-lg text-xs"
                >
                  Save
                </button>
              </form>
              <p className="text-[10px] text-slate-400">
                Your key is stored locally in your browser session for direct AI calls.
              </p>
            </div>
          )}

          {/* Chat Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/60 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="flex-shrink-0 mt-0.5">
                    <RobotAvatar size="sm" isBlinking={false} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 space-y-2 shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-teal-700 text-white rounded-tr-none'
                      : 'bg-white text-slate-800 rounded-tl-none border border-slate-200/80'
                  }`}
                >
                  <FormattedMessage text={msg.text} isUser={msg.sender === 'user'} />

                  {/* REALTIME AGENT CARDS UI RENDERER */}
                  {msg.agents && msg.agents.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-slate-100 space-y-2">
                      <div className="flex items-center gap-1 text-[11px] font-extrabold text-teal-800 uppercase tracking-wider">
                        <UserCheck className="w-3.5 h-3.5 text-teal-600" />
                        <span>Verified Platform Agents</span>
                      </div>

                      <div className="space-y-2">
                        {msg.agents.map((agent, aIdx) => (
                          <div
                            key={aIdx}
                            className="bg-teal-50/50 hover:bg-teal-50 border border-teal-200/80 rounded-xl p-2.5 transition-all text-slate-900 shadow-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-extrabold text-xs text-slate-900">{agent.name}</span>
                              <span className="flex items-center gap-0.5 bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded-md font-bold">
                                <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                                {agent.rating}
                              </span>
                            </div>

                            <p className="text-[11px] text-slate-500 mt-0.5 font-medium">{agent.agency}</p>

                            <a
                              href={`tel:${agent.phone}`}
                              className="mt-2 inline-flex items-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all"
                            >
                              <Phone className="w-3 h-3" />
                              <span>{agent.phone}</span>
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div
                    className={`text-[9px] text-right ${
                      msg.sender === 'user' ? 'text-teal-200' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </div>

                  {/* Suggestions Pills */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {msg.suggestions.map((sug, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(sug)}
                          className="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-[10px] font-semibold border border-teal-200/60 transition-colors flex items-center gap-1 text-left"
                        >
                          <span>{sug}</span>
                          <ArrowRight className="w-2.5 h-2.5" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-slate-800 text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                    U
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 justify-start items-center">
                <div className="flex-shrink-0 animate-bounce-subtle">
                  <RobotAvatar size="sm" isBlinking={true} />
                </div>
                <div className="bg-white border border-slate-200 p-3 rounded-2xl text-slate-500 text-xs flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-ping" />
                  <span>Robot is retrieving verified agents & data...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                autoFocus
                placeholder="Ask about Multan agents, Lahore vs Multan, ROI..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isLoading}
                className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition-all font-medium"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isLoading}
                className="p-2.5 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white rounded-xl shadow-md transition-all flex items-center justify-center"
                title="Send query to Robot"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                <Zap className="w-3 h-3 text-teal-600" />
                UrbanVista Real Estate AI Robot
              </span>
              <button
                onClick={() => openModal('gemini-key')}
                className="text-teal-700 font-semibold hover:underline"
              >
                Gemini Key Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};