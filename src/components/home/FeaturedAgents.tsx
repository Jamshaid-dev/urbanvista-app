'use client';

import React from 'react';
import {
  ShieldCheck,
  Phone,
  Star,
  CheckCircle,
  MessageSquare
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ScrollReveal } from '@/components/common/ScrollReveal';

export const FeaturedAgents: React.FC = () => {
  const { agents, openModal, currentRole, verifyAgent } = useApp();

  return (
    <section className="py-20 bg-white border-t border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section Header with Scroll Reveal */}
        <ScrollReveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Real Estate Advisory
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                Featured Verified Agents & Agencies
              </h2>
              <p className="text-slate-600 mt-2 max-w-2xl text-sm md:text-base">
                Connect directly with government-accredited brokers possessing deep local knowledge of Islamabad CDA, Lahore LDA, Karachi SBCA, and Multan MDA regulatory frameworks.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-500">Platform Verification Standard:</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                100% License Verified
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Agents Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {agents.map((agent, aIdx) => (
            <ScrollReveal key={agent.id} delay={aIdx * 150} direction="up">
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-lg shadow-slate-900/5 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between hover:-translate-y-2 h-full">
                <div>
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <img
                        src={agent.profileImageUrl}
                        alt={agent.name}
                        className="w-16 h-16 rounded-2xl object-cover shadow-md border-2 border-white"
                        loading="lazy"
                      />
                      {agent.verifiedStatus && (
                        <span
                          className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-md ring-2 ring-white"
                          title="Verified Real Estate Agent"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-extrabold text-slate-900 text-lg leading-tight">
                        {agent.name}
                      </h3>
                      <p className="text-xs text-teal-700 font-bold mt-0.5">{agent.agencyName}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                          {agent.licenseNumber}
                        </span>
                        <span className="text-[10px] font-bold text-slate-500">
                          • {agent.city}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-2xl text-center border border-slate-100">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Rating</span>
                      <span className="font-extrabold text-slate-900 text-xs flex items-center justify-center gap-1">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        {agent.rating}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Deals Closed</span>
                      <span className="font-extrabold text-teal-700 text-xs">{agent.closedDealsCount}+</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Active Portfolio</span>
                      <span className="font-extrabold text-slate-900 text-xs">{agent.activeListingsCount} Units</span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {agent.bio}
                  </p>

                  <div className="mt-3">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                      Core Specialization:
                    </span>
                    <span className="text-xs font-semibold text-slate-800 bg-teal-50/60 text-teal-900 px-2.5 py-1 rounded-lg border border-teal-100 inline-block">
                      {agent.specialization}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                  <button
                    onClick={() => {
                      openModal('contact-agent', {
                        agentId: agent.id,
                        agentName: agent.name,
                        agencyName: agent.agencyName,
                        phoneNumber: agent.phoneNumber
                      });
                    }}
                    className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Schedule Consultation / Inquire</span>
                  </button>

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <a
                      href={`tel:${agent.phoneNumber}`}
                      className="flex-1 py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Phone className="w-3 h-3 text-teal-700" />
                      <span>{agent.phoneNumber}</span>
                    </a>

                    {currentRole === 'super_admin' && (
                      <button
                        onClick={() => verifyAgent(agent.id, !agent.verifiedStatus)}
                        className={`px-2.5 py-1.5 rounded-lg font-bold text-[10px] transition-colors ${
                          agent.verifiedStatus
                            ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                            : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        }`}
                      >
                        {agent.verifiedStatus ? 'Revoke' : 'Approve'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
