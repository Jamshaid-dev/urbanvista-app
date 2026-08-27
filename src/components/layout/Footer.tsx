'use client';

import React from 'react';
import { Building2, ShieldCheck, Phone, Mail, MapPin, ExternalLink, Cpu, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const Footer: React.FC = () => {
  const { setActiveTab, setCurrentRole, openModal } = useApp();

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center text-white shadow-md">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-extrabold text-xl tracking-tight text-white flex items-center gap-0.5">
                  <span>Urban</span>
                  <span className="text-teal-400">Vista</span>
                </div>
                <div className="text-[10px] font-bold tracking-widest text-teal-400 uppercase -mt-1">
                  ESTATES PORTAL
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Pakistan’s premier enterprise-grade real estate gateway. Featuring interactive 3D WebGL architectural visualization, multi-year net ROI simulations, developer 20/80 milestone plans, and role-based governance.
            </p>

            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => openModal('gemini-key')}
                className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-teal-300 text-xs font-semibold rounded-lg border border-slate-700 flex items-center gap-1.5 transition-colors"
              >
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                <span>Google Gemini AI Settings</span>
              </button>
            </div>
          </div>

          {/* Col 2: The 4 Major Pakistani Hubs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              4 Major Corridors
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => setActiveTab('projects')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Islamabad (Sector F-10 & Eighteen)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('projects')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Lahore (DHA Phase 6 & Gulberg)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('projects')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Karachi (Clifton Marina & Emaar)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('projects')}
                  className="hover:text-teal-400 transition-colors"
                >
                  Multan (Bosan Road & DHA Multan)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Role Portals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Role Workspaces
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => {
                    setCurrentRole('super_admin');
                    setActiveTab('admin-dashboard');
                  }}
                  className="hover:text-purple-400 transition-colors flex items-center gap-1"
                >
                  <span>Super Admin (Platform Owner)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentRole('agent');
                    setActiveTab('agent-dashboard');
                  }}
                  className="hover:text-teal-400 transition-colors"
                >
                  Agent Control Hub (CRUD & Leads)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentRole('client');
                    setActiveTab('client-dashboard');
                  }}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Investor Portfolio & Compare
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('roi')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  Live Financial ROI Simulator
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Regulatory & Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Regulatory Clearances
            </h4>
            <div className="space-y-2 text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>CDA (Capital Development Authority)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>LDA (Lahore Development Authority)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>SBCA (Sindh Building Control Authority)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>MDA (Multan Development Authority)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 UrbanVista Estates Portal Pakistan. All rights reserved. Enterprise Architecture Specification.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
              100% Encrypted RBAC Sessions
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
