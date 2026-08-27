'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { useApp } from '@/context/AppContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CityShowcase } from '@/components/home/CityShowcase';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { FeaturedAgents } from '@/components/home/FeaturedAgents';
import { ROICalculatorSection } from '@/components/home/ROICalculatorSection';
import { SuperAdminDashboard } from '@/components/dashboards/SuperAdminDashboard';
import { AgentDashboard } from '@/components/dashboards/AgentDashboard';
import { ClientDashboard } from '@/components/dashboards/ClientDashboard';
import { GeminiChatbot } from '@/components/chat/GeminiChatbot';
import { AuthModal } from '@/components/modals/AuthModal';
import { ProjectModal } from '@/components/modals/ProjectModal';
import { GeminiKeyModal } from '@/components/modals/GeminiKeyModal';
import { ROIReportModal } from '@/components/modals/ROIReportModal';
import { ContactAgentModal } from '@/components/modals/ContactAgentModal';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

// DYNAMIC IMPORT WITH SSR DISABLED (Prevents Webpack/SSR crash for Three.js)
const Hero3DCanvas = dynamic(
  () => import('@/components/home/Hero3DCanvas').then((mod) => mod.Hero3DCanvas),
  { ssr: false }
);

export default function Home() {
  const { activeTab, toasts, removeToast } = useApp();
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>('All');

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-teal-500 selection:text-white">
      {/* Universal Top Header */}
      <Navbar />

      {/* Main Content Area based on Active Tab */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            {/* 1. Interactive 3D Hero Viewport */}
            <Hero3DCanvas />

            {/* 2. The 4 Major Pakistan Corridors Showcase */}
            <CityShowcase
              onSelectCityFilter={(city) => {
                setSelectedCityFilter(city);
              }}
            />

            {/* 3. Featured Off-Plan Projects & Comparison */}
            <FeaturedProjects
              selectedCityFilter={selectedCityFilter}
              onSelectCityFilter={(city) => setSelectedCityFilter(city)}
            />

            {/* 4. Interactive Financial ROI Simulator (3, 5, 10 Year Forecasts) */}
            <ROICalculatorSection />

            {/* 5. Verified Real Estate Agent Directory */}
            <FeaturedAgents />
          </>
        )}

        {activeTab === 'projects' && (
          <div className="py-8">
            <FeaturedProjects selectedCityFilter={selectedCityFilter} />
          </div>
        )}

        {activeTab === 'agents' && (
          <div className="py-8">
            <FeaturedAgents />
          </div>
        )}

        {activeTab === 'roi' && (
          <div className="py-8 bg-slate-900 min-h-[85vh]">
            <ROICalculatorSection />
          </div>
        )}

        {activeTab === 'admin-dashboard' && <SuperAdminDashboard />}

        {activeTab === 'agent-dashboard' && <AgentDashboard />}

        {activeTab === 'client-dashboard' && <ClientDashboard />}
      </main>

      {/* Universal Enterprise Footer */}
      <Footer />

      {/* Global AI Chatbot */}
      <GeminiChatbot />

      {/* Global Modals */}
      <AuthModal />
      <ProjectModal />
      <GeminiKeyModal />
      <ROIReportModal />
      <ContactAgentModal />

      {/* Global Toast Notifications Stack */}
      <div className="fixed top-20 right-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl shadow-2xl border flex items-start gap-3 animate-slide-left transition-all ${
              toast.type === 'success'
                ? 'bg-emerald-900/95 text-white border-emerald-500/40 shadow-emerald-950/30'
                : toast.type === 'warning'
                ? 'bg-amber-900/95 text-white border-amber-500/40 shadow-amber-950/30'
                : toast.type === 'error'
                ? 'bg-rose-900/95 text-white border-rose-500/40 shadow-rose-950/30'
                : 'bg-slate-900/95 text-white border-slate-700 shadow-slate-950/40'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <Info className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1 text-xs">
              <div className="font-bold text-white text-sm leading-tight">{toast.title}</div>
              <div className="text-slate-200 mt-0.5 leading-snug">{toast.message}</div>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white p-0.5 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}