'use client';

import React, { useState } from 'react';
import {
  UserCheck,
  Bookmark,
  TrendingUp,
  Building2,
  Calendar,
  Layers,
  ArrowRight,
  Trash2,
  Eye,
  Sliders,
  DollarSign,
  MessageSquare,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProjectListing } from '@/types';

export const ClientDashboard: React.FC = () => {
  const {
    projects,
    bookmarkedProjectIds,
    toggleBookmark,
    openModal,
    formatPrice,
    leads,
    currentUser,
    setActiveTab
  } = useApp();

  const [activeTab, setActiveTabLocal] = useState<'bookmarks' | 'compare' | 'inquiries' | 'preferences'>('compare');

  // Bookmarked projects list
  const savedProjects = projects.filter((p) => bookmarkedProjectIds.includes(p.id));

  // Compare up to 3 properties
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>(
    savedProjects.length > 0 ? savedProjects.slice(0, 3).map((p) => p.id) : ['proj-1', 'proj-2', 'proj-3']
  );

  const compareProjectsList = projects.filter((p) => selectedForCompare.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-bold uppercase tracking-wider border border-teal-500/30">
                Private Investor Portal
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Investment Portfolio & Comparison Engine
            </h1>
            <p className="text-slate-400 text-xs md:text-sm">
              Evaluate Pakistan off-plan assets side-by-side, forecast net rental streams, and manage direct agent consultations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('projects')}
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg shadow-teal-600/20 transition-all"
            >
              <Building2 className="w-4 h-4" />
              <span>Explore More Projects</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
          {[
            { id: 'compare', label: `Side-by-Side Comparison (${compareProjectsList.length})` },
            { id: 'bookmarks', label: `Saved Watchlist (${savedProjects.length})` },
            { id: 'inquiries', label: `My Inquiries & Chat Logs (${leads.length})` },
            { id: 'preferences', label: 'Investor Profile & Budget' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTabLocal(tab.id as any)}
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

        {/* Tab 1: Side-by-Side Comparison Workspace */}
        {activeTab === 'compare' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Multi-Property Comparative Matrix</h3>
                  <p className="text-xs text-slate-500">Compare 3 developments simultaneously on price, yields, payment terms, and ROI.</p>
                </div>

                {/* Quick project selector pills */}
                <div className="flex flex-wrap gap-1.5">
                  {projects.map((p) => {
                    const isSel = selectedForCompare.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        onClick={() => {
                          if (isSel) {
                            if (selectedForCompare.length > 1) {
                              setSelectedForCompare(selectedForCompare.filter((id) => id !== p.id));
                            }
                          } else {
                            if (selectedForCompare.length < 3) {
                              setSelectedForCompare([...selectedForCompare, p.id]);
                            } else {
                              setSelectedForCompare([selectedForCompare[1], selectedForCompare[2], p.id]);
                            }
                          }
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                          isSel
                            ? 'bg-teal-700 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {p.title.split(' ')[0]} ({p.city})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Comparative Table Matrix */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="p-3.5 bg-slate-50 text-slate-500 font-bold uppercase w-1/4">
                        Investment Metrics
                      </th>
                      {compareProjectsList.map((p) => (
                        <th key={p.id} className="p-3.5 font-bold text-slate-900 w-1/4">
                          <div className="flex items-center gap-2">
                            <img
                              src={p.mainImage}
                              alt={p.title}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                            <div>
                              <div className="text-sm font-bold line-clamp-1">{p.title}</div>
                              <span className="text-[10px] text-teal-700 font-semibold">{p.city}</span>
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {/* Base Price */}
                    <tr>
                      <td className="p-3.5 bg-slate-50 font-bold text-slate-700">Starting Base Price</td>
                      {compareProjectsList.map((p) => (
                        <td key={p.id} className="p-3.5 font-extrabold text-slate-900 text-sm">
                          {formatPrice(p.basePricePKR)}
                        </td>
                      ))}
                    </tr>

                    {/* Rental Yield % */}
                    <tr>
                      <td className="p-3.5 bg-slate-50 font-bold text-slate-700">Projected Rental Yield</td>
                      {compareProjectsList.map((p) => (
                        <td key={p.id} className="p-3.5 font-extrabold text-teal-700 text-sm">
                          {p.estimatedRentalYield}% / year
                        </td>
                      ))}
                    </tr>

                    {/* Capital Appreciation */}
                    <tr>
                      <td className="p-3.5 bg-slate-50 font-bold text-slate-700">Capital Appreciation Forecast</td>
                      {compareProjectsList.map((p) => (
                        <td key={p.id} className="p-3.5 font-bold text-emerald-600">
                          +{p.capitalAppreciationEst}% / year
                        </td>
                      ))}
                    </tr>

                    {/* Payment Plan Milestone */}
                    <tr>
                      <td className="p-3.5 bg-slate-50 font-bold text-slate-700">Milestone Payment Plan</td>
                      {compareProjectsList.map((p) => (
                        <td key={p.id} className="p-3.5 font-semibold text-slate-800">
                          <span className="bg-teal-50 text-teal-900 px-2 py-1 rounded-md text-[11px] font-bold border border-teal-100">
                            {p.paymentPlanType}
                          </span>
                        </td>
                      ))}
                    </tr>

                    {/* Handover Date */}
                    <tr>
                      <td className="p-3.5 bg-slate-50 font-bold text-slate-700">Completion & Handover</td>
                      {compareProjectsList.map((p) => (
                        <td key={p.id} className="p-3.5 text-slate-700 font-medium">
                          {p.expectedCompletionDate}
                        </td>
                      ))}
                    </tr>

                    {/* 5-Year Estimated Net Gain */}
                    <tr>
                      <td className="p-3.5 bg-slate-50 font-bold text-slate-700">5-Year Cumulative Net ROI</td>
                      {compareProjectsList.map((p) => {
                        const estimatedGain = p.basePricePKR * (p.estimatedRentalYield / 100 * 5 + p.capitalAppreciationEst / 100 * 5);
                        return (
                          <td key={p.id} className="p-3.5 font-black text-slate-900 text-sm">
                            +{formatPrice(estimatedGain)}
                          </td>
                        );
                      })}
                    </tr>

                    {/* Action */}
                    <tr>
                      <td className="p-3.5 bg-slate-50 font-bold text-slate-700">Direct Inquiries</td>
                      {compareProjectsList.map((p) => (
                        <td key={p.id} className="p-3.5">
                          <button
                            onClick={() => openModal('project-detail', { project: p })}
                            className="w-full py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold text-xs transition-colors"
                          >
                            Inspect 3D & Book
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Saved Watchlist */}
        {activeTab === 'bookmarks' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900">Your Saved Investment Watchlist</h3>

            {savedProjects.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
                <Bookmark className="w-12 h-12 text-slate-300 mx-auto" />
                <h4 className="font-bold text-slate-800">Your Watchlist is Currently Empty</h4>
                <p className="text-xs text-slate-500">
                  Bookmark projects from the public listings to store them here for tracking.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedProjects.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44">
                        <img src={p.mainImage} alt={p.title} className="w-full h-full object-cover" />
                        <button
                          onClick={() => toggleBookmark(p.id)}
                          className="absolute top-3 right-3 p-2 bg-white text-rose-600 rounded-full shadow-md hover:bg-rose-50"
                          title="Remove from saved"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="p-5 space-y-2">
                        <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                          {p.city}
                        </span>
                        <h4 className="font-bold text-slate-900 text-base leading-snug">{p.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2">{p.description}</p>
                      </div>
                    </div>

                    <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">Starting Price</span>
                        <span className="text-sm font-extrabold text-slate-900">{formatPrice(p.basePricePKR)}</span>
                      </div>

                      <button
                        onClick={() => openModal('project-detail', { project: p })}
                        className="py-2 px-3.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Inquiries */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Your Dispatched Inquiries & Consultation Requests</h3>

            <div className="space-y-3">
              {leads.map((lead) => (
                <div key={lead.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Target: {lead.projectTitle}</span>
                    <span className="px-2 py-0.5 bg-teal-100 text-teal-800 rounded-md font-bold text-[10px]">
                      Status: {lead.status}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{lead.message}</p>
                  <div className="text-[10px] text-slate-400">
                    Dispatched on {new Date(lead.createdAt).toLocaleDateString()} via {lead.preferredContactMethod.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Preferences */}
        {activeTab === 'preferences' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm max-w-2xl space-y-6">
            <h3 className="text-xl font-bold text-slate-900">Investment Strategy & Capital Preferences</h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Target Capital Budget (PKR)</label>
                <input
                  type="text"
                  defaultValue="PKR 50,000,000 to PKR 150,000,000"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Preferred Pakistan Investment Corridors</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {['Islamabad Margalla / Diplomatic', 'Lahore DHA / Gulberg', 'Karachi Clifton Marina', 'Multan Bosan Road / DHA'].map((city, idx) => (
                    <label key={idx} className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer">
                      <input type="checkbox" defaultChecked={idx < 2} className="rounded text-teal-600" />
                      <span className="font-semibold text-slate-800">{city}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Preferred Asset Strategy</label>
                <select className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium">
                  <option>Off-Plan 20/80 Construction Milestones (High Capital Gain)</option>
                  <option>Completed Residential (Immediate Rental Cash Flow)</option>
                  <option>Commercial CBD Offices (Long-term Corporate Leases)</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
