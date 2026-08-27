'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  MessageSquare,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  FileSpreadsheet,
  Download,
  Share2,
  Filter,
  Eye,
  Sliders,
  DollarSign,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProjectListing, LeadInboxItem } from '@/types';

export const AgentDashboard: React.FC = () => {
  const {
    currentUser,
    projects,
    leads,
    deleteProject,
    openModal,
    updateLeadStatus,
    formatPrice,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'listings' | 'leads' | 'roi-sheet' | 'profile'>('listings');
  const [leadFilterStatus, setLeadFilterStatus] = useState<string>('ALL');

  // Filter agent specific projects & leads
  const agentProjects = projects; // Show full active portfolio with full CRUD
  const agentLeads = leads;

  const filteredLeads = agentLeads.filter((l) => {
    if (leadFilterStatus === 'ALL') return true;
    return l.status === leadFilterStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Agent Header Banner */}
        <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-slate-900 rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="/images/agents/agent-1.jpg"
              alt="Malik Hamza Khan"
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white/20 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-bold uppercase tracking-wider border border-teal-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Verified Real Estate Agency Partner
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-1">
                Apex Capital Estates & Advisory
              </h1>
              <p className="text-teal-200 text-xs md:text-sm mt-0.5">
                License #ISB-REA-77291 • Islamabad & Nationwide Luxury Portfolios
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => openModal('project-detail', { createMode: true })}
              className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-teal-500/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Publish New Project</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold uppercase block">Active Listings</span>
            <div className="text-2xl font-black text-slate-900 mt-1">{agentProjects.length} Projects</div>
            <span className="text-xs text-teal-700 font-semibold mt-1 block">Live on Public Marketplace</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold uppercase block">Total Leads Captured</span>
            <div className="text-2xl font-black text-slate-900 mt-1">{agentLeads.length} Inquiries</div>
            <span className="text-xs text-emerald-600 font-semibold mt-1 block">
              {agentLeads.filter((l) => l.status === 'NEW').length} New / Uncontacted
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold uppercase block">Average Yield Target</span>
            <div className="text-2xl font-black text-teal-700 mt-1">13.8% / yr</div>
            <span className="text-xs text-slate-500 font-medium mt-1 block">Commercial & Penthouse Tiers</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold uppercase block">Agency Clearance</span>
            <div className="text-2xl font-black text-emerald-600 mt-1">NOC Verified</div>
            <span className="text-xs text-slate-500 font-medium mt-1 block">CDA & LDA Registered</span>
          </div>
        </div>

        {/* Workspace Tab Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
          {[
            { id: 'listings', label: `My Active Listings (${agentProjects.length})` },
            { id: 'leads', label: `Lead Inbox & Inquiries (${agentLeads.length})` },
            { id: 'roi-sheet', label: 'Branded ROI Summary Sheet' },
            { id: 'profile', label: 'Agency Profile & License Settings' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-teal-700 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Listings CRUD */}
        {activeTab === 'listings' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Manage Off-Plan Portfolio</h3>
                <p className="text-xs text-slate-500">Edit prices, 20/80 milestone timelines, and media assets in real time.</p>
              </div>

              <button
                onClick={() => openModal('project-detail', { createMode: true })}
                className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Listing Entry</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {agentProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 w-full">
                      <img
                        src={project.mainImage}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-slate-900/90 text-white text-[10px] font-bold rounded-md">
                        {project.city}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-0.5 bg-teal-600 text-white text-[10px] font-bold rounded-md">
                        {project.estimatedRentalYield}% Yield
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <h4 className="font-bold text-slate-900 text-base leading-tight">
                        {project.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-mono">{project.specificLocation}</p>
                      <div className="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-1 rounded-md inline-block">
                        {project.paymentPlanType}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                    <div className="flex items-center justify-between py-3">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">Base Price</span>
                        <span className="text-sm font-extrabold text-slate-900">
                          {formatPrice(project.basePricePKR)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block font-semibold">Milestones</span>
                        <span className="text-xs font-bold text-slate-700">
                          {project.paymentMilestones.length} Phases
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => openModal('project-detail', { project, editMode: true })}
                        className="py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit Listing</span>
                      </button>

                      <button
                        onClick={() => deleteProject(project.id)}
                        className="py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Archive</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Lead Inbox */}
        {activeTab === 'leads' && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Incoming Client Inquiries & Lead Pipeline</h3>
                <p className="text-xs text-slate-500">Track client requests, preferred contact channels, and budget specifications.</p>
              </div>

              {/* Status Filter Chips */}
              <div className="flex items-center gap-1.5">
                {['ALL', 'NEW', 'CONTACTED', 'IN_PROGRESS', 'CLOSED'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setLeadFilterStatus(st)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      leadFilterStatus === st
                        ? 'bg-teal-700 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="p-5 rounded-2xl border border-slate-200 hover:border-teal-300 transition-all bg-slate-50/50 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-800 font-bold text-sm flex items-center justify-center">
                        {lead.clientName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{lead.clientName}</h4>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span>{lead.clientPhone}</span>
                          <span>•</span>
                          <span>{lead.clientEmail}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 font-medium">Budget:</span>
                      <span className="text-xs font-extrabold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                        PKR {lead.investmentBudget.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700">
                    <strong className="text-slate-900 block mb-1">Target Project: {lead.projectTitle}</strong>
                    <p className="leading-relaxed">{lead.message}</p>
                  </div>

                  {/* Actions & Status update */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500">Update Lead Status:</span>
                      {(['NEW', 'CONTACTED', 'IN_PROGRESS', 'CLOSED'] as const).map((st) => (
                        <button
                          key={st}
                          onClick={() => updateLeadStatus(lead.id, st)}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold transition-all ${
                            lead.status === st
                              ? 'bg-teal-700 text-white shadow-xs'
                              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/${lead.clientPhone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center gap-1"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>WhatsApp Client</span>
                      </a>
                      <a
                        href={`tel:${lead.clientPhone}`}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg flex items-center gap-1"
                      >
                        <Phone className="w-3 h-3" />
                        <span>Direct Call</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Branded ROI Sheet */}
        {activeTab === 'roi-sheet' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Branded ROI Summary Sheet Generator</h3>
                <p className="text-xs text-slate-500">
                  Generate professional client investment packages stamped with Apex Capital branding & license credentials.
                </p>
              </div>

              <button
                onClick={() => {
                  openModal('roi-report', {
                    basePricePKR: 48500000,
                    timeHorizonYears: 5,
                    planType: 'milestone'
                  });
                }}
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Preview & Print ROI Sheet</span>
              </button>
            </div>

            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-slate-50 space-y-3">
              <FileSpreadsheet className="w-12 h-12 text-teal-600 mx-auto" />
              <h4 className="font-bold text-slate-800 text-base">Automatic PDF & Print Ready Formats</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Includes cash-outflow milestones, projected rental yields, sovereign tax deductions, and customized client quotation headers.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Profile Settings */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6 max-w-2xl">
            <h3 className="text-xl font-bold text-slate-900">Agency Branding & Public Bio</h3>
            
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Agency Name</label>
                <input
                  type="text"
                  defaultValue="Apex Capital Estates & Advisory"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">License & Registration Number</label>
                <input
                  type="text"
                  defaultValue="ISB-REA-77291"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-medium focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Official WhatsApp & Direct Phone</label>
                <input
                  type="text"
                  defaultValue="+92 300 8594210"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Agency Bio & Specialization</label>
                <textarea
                  rows={3}
                  defaultValue="Senior Real Estate Consultant with 12+ years specializing in off-plan high-yield developments across Margalla Hills, Diplomatic Enclave, and CDA Sector investments."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <button
                onClick={() => showToast('Profile Saved', 'Agency credentials updated on the public directory.', 'success')}
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl shadow-sm"
              >
                Save Agency Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
