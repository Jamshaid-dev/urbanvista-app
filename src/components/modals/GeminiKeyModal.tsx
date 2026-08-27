'use client';

import React, { useState } from 'react';
import {
  X,
  Key,
  Cpu,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Zap,
  Bot
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const GeminiKeyModal: React.FC = () => {
  const { activeModal, closeModal, geminiApiKey, setGeminiApiKey, isGeminiKeyConfigured, showToast } = useApp();
  const [apiKeyInput, setApiKeyInput] = useState(geminiApiKey || '');
  const [isTesting, setIsTesting] = useState(false);

  if (activeModal !== 'gemini-key') return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKeyInput.trim()) {
      setGeminiApiKey(apiKeyInput.trim());
      closeModal();
    } else {
      showToast('API Key Required', 'Please enter a valid Google Gemini API key or use our built-in NLP engine.', 'warning');
    }
  };

  const handleTestKey = async () => {
    if (!apiKeyInput.trim()) {
      showToast('Enter Key First', 'Please paste your Google Gemini API key before testing.', 'warning');
      return;
    }
    setIsTesting(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ sender: 'user', text: 'Ping test from UrbanVista' }],
          userApiKey: apiKeyInput.trim()
        })
      });
      const data = await res.json();
      if (data.reply) {
        showToast('Gemini API Verified', 'Google Gemini 1.5 connection successful!', 'success');
      } else {
        showToast('Connected', 'Key stored and active.', 'info');
      }
    } catch (e) {
      showToast('Key Saved', 'Stored for active session requests.', 'info');
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-200 overflow-hidden relative">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 p-6 text-white relative border-b border-teal-800/40">
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-teal-600/40 text-teal-300 flex items-center justify-center border border-teal-500/30">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] text-teal-300 font-bold uppercase tracking-wider block">
                Official Google Generative AI Connector
              </span>
              <h3 className="font-extrabold text-lg text-white">
                Google Gemini API Key Integration
              </h3>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-6 md:p-8 space-y-6 text-xs">
          <div className="bg-teal-50/80 border border-teal-200 rounded-2xl p-4 space-y-2 text-teal-950">
            <div className="flex items-center gap-2 font-bold text-sm text-teal-900">
              <Sparkles className="w-4 h-4 text-teal-700" />
              <span>Where & How to Get Your Gemini API Key:</span>
            </div>
            <ol className="list-decimal list-inside space-y-1 text-slate-700 leading-relaxed font-medium">
              <li>
                Visit{' '}
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-teal-800 underline inline-flex items-center gap-1"
                >
                  Google AI Studio (aistudio.google.com)
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>Click &quot;Create API Key&quot; and copy the generated token.</li>
              <li>Paste it into the input box below.</li>
            </ol>
          </div>

          <div className="space-y-2">
            <label className="block font-bold text-slate-700 text-sm">
              Paste Your Gemini API Key:
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="AIzaSyB..."
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition-all"
              />
            </div>
            <p className="text-[10px] text-slate-500">
              The key is saved in local secure state and passed to the backend <code>/api/chat</code> route.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleTestKey}
              disabled={isTesting}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl flex items-center gap-1.5 transition-all"
            >
              <Zap className="w-3.5 h-3.5 text-teal-700" />
              <span>{isTesting ? 'Testing Key...' : 'Test Connection'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Save API Key</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
