'use client';

import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  TrendingUp,
  Calendar,
  Layers,
  Bookmark,
  Share2,
  ArrowRight,
  Filter,
  Search,
  CheckCircle2,
  DollarSign,
  FileText,
  Eye,
  Edit,
  Trash2,
  Sparkles,
  SlidersHorizontal
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProjectListing, PropertyType } from '@/types';
import { ScrollReveal } from '@/components/common/ScrollReveal';

interface FeaturedProjectsProps {
  selectedCityFilter?: string;
  onSelectCityFilter?: (city: string) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({
  selectedCityFilter = 'All',
  onSelectCityFilter
}) => {
  const {
    projects,
    formatPrice,
    currency,
    bookmarkedProjectIds,
    toggleBookmark,
    isBookmarked,
    openModal,
    currentRole,
    deleteProject,
    setActiveTab
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState(selectedCityFilter);
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [minYieldFilter, setMinYieldFilter] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'yield-desc'>('featured');

  // Filter projects dynamically
  const filteredProjects = projects.filter((p) => {
    // City filter
    if (cityFilter !== 'All') {
      if (p.city.toLowerCase() !== cityFilter.toLowerCase()) {
        return false;
      }
    }

    // Type filter
    if (typeFilter !== 'All' && p.propertyType !== typeFilter) {
      return false;
    }

    // Min yield
    if (minYieldFilter > 0 && p.estimatedRentalYield < minYieldFilter) {
      return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchLoc = p.specificLocation.toLowerCase().includes(q);
      const matchDev = p.developerName.toLowerCase().includes(q);
      const matchCity = p.city.toLowerCase().includes(q);
      if (!matchTitle && !matchLoc && !matchDev && !matchCity) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.basePricePKR - b.basePricePKR;
    if (sortBy === 'price-desc') return b.basePricePKR - a.basePricePKR;
    if (sortBy === 'yield-desc') return b.estimatedRentalYield - a.estimatedRentalYield;
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  const cities = ['All', 'Islamabad', 'Lahore', 'Karachi', 'Multan'];
  const propertyTypes: { id: string; label: string }[] = [
    { id: 'All', label: 'All Assets' },
    { id: 'OFF_PLAN', label: 'Off-Plan 20/80' },
    { id: 'RESIDENTIAL', label: 'Luxury Residential' },
    { id: 'COMMERCIAL', label: 'Corporate CBD' },
    { id: 'PENTHOUSE', label: 'Sky Penthouses' }
  ];

  return (
    <section id="projects-section" className="py-20 bg-slate-50 border-t border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        {/* Header with Scroll Reveal */}
        <ScrollReveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/80 text-teal-900 text-xs font-bold uppercase tracking-wider mb-3">
                <Building2 className="w-3.5 h-3.5" />
                Verified Off-Plan & Landmark Portfolio
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                Featured Investment Projects
              </h2>
              <p className="text-slate-600 mt-2 max-w-2xl text-sm md:text-base">
                Explore bank-grade vetted real estate masterplans with developer milestone schedules (20/80, 25/75, 15/85) across Islamabad, Lahore, Karachi, and Multan.
              </p>
            </div>

            {(currentRole === 'agent' || currentRole === 'super_admin') && (
              <button
                onClick={() => setActiveTab(currentRole === 'agent' ? 'agent-dashboard' : 'admin-dashboard')}
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-md transition-all"
              >
                <Edit className="w-4 h-4" />
                Manage & Add Listings
              </button>
            )}
          </div>
        </ScrollReveal>

        {/* Search & Filter Bar with Scroll Reveal */}
        <ScrollReveal direction="up" delay={150}>
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg shadow-slate-900/5 border border-slate-200/80 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* Text Search */}
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by project name, developer, or area (e.g. Margalla, DHA, Clifton, Bosan Road Multan)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs md:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition-all"
                />
              </div>

              {/* City Quick Filter */}
              <div className="md:col-span-3">
                <select
                  value={cityFilter}
                  onChange={(e) => {
                    setCityFilter(e.target.value);
                    if (onSelectCityFilter) onSelectCityFilter(e.target.value);
                  }}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs md:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      City: {c === 'All' ? 'All Major Cities' : c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Minimum Yield */}
              <div className="md:col-span-2">
                <select
                  value={minYieldFilter}
                  onChange={(e) => setMinYieldFilter(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs md:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                >
                  <option value={0}>Min Yield: Any</option>
                  <option value={11}>Min 11.0% Yield</option>
                  <option value={13}>Min 13.0% Yield</option>
                  <option value={15}>Min 15.0% Yield</option>
                </select>
              </div>

              {/* Sorting */}
              <div className="md:col-span-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs md:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                >
                  <option value="featured">Sort: Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="yield-desc">Yield: Highest ROI</option>
                </select>
              </div>
            </div>

            {/* Property Type Filter Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-500 mr-2 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Asset Class:
              </span>
              {propertyTypes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTypeFilter(t.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    typeFilter === t.id
                      ? 'bg-teal-700 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}

              <span className="ml-auto text-xs font-semibold text-slate-500">
                Showing <strong className="text-slate-900">{filteredProjects.length}</strong> of {projects.length} Projects
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Projects Cards Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, pIdx) => {
            const isSaved = isBookmarked(project.id);

            return (
              <ScrollReveal key={project.id} delay={pIdx * 120} direction="up">
                <div className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col hover:-translate-y-2 h-full">
                  {/* Project Image Viewport */}
                  <div className="relative h-60 w-full overflow-hidden bg-slate-900">
                    <img
                      src={project.mainImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1 border border-white/20">
                        <MapPin className="w-3 h-3 text-teal-400" />
                        {project.city}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => toggleBookmark(project.id)}
                          className={`p-2 rounded-full backdrop-blur-md transition-all ${
                            isSaved
                              ? 'bg-teal-600 text-white shadow-md'
                              : 'bg-white/80 hover:bg-white text-slate-800'
                          }`}
                          title={isSaved ? 'Remove from Saved Portfolio' : 'Bookmark to Portfolio'}
                        >
                          <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    {/* Bottom Image Overlay: Yield & Milestone tags */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-teal-500/90 backdrop-blur-md text-slate-950 text-xs font-black flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {project.estimatedRentalYield}% ROI Yield
                      </span>

                      <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 backdrop-blur-md text-teal-300 text-[11px] font-bold border border-teal-500/30">
                        {project.paymentPlanType.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-teal-800">{project.developerName}</span>
                        <span className="flex items-center gap-1 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          Due {project.expectedCompletionDate.substring(0, 7)}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 leading-snug group-hover:text-teal-700 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {project.features.slice(0, 2).map((feat, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-2.5 h-2.5 text-teal-600" />
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing & Actions */}
                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                            Starting Base Price
                          </span>
                          <span className="text-xl font-extrabold text-slate-900">
                            {formatPrice(project.basePricePKR)}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 font-medium block">Appreciation Est.</span>
                          <span className="text-xs font-bold text-emerald-600">
                            +{project.capitalAppreciationEst}% / yr
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => openModal('project-detail', { project })}
                          className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect & Plan</span>
                        </button>

                        <button
                          onClick={() => {
                            openModal('contact-agent', {
                              project,
                              agentId: project.agentId,
                              agentName: project.agentName
                            });
                          }}
                          className="py-2 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                        >
                          <span>Inquire Lead</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {(currentRole === 'agent' || currentRole === 'super_admin') && (
                        <div className="pt-2 flex items-center justify-between border-t border-dashed border-slate-200 text-xs">
                          <span className="text-slate-400 font-medium">Owner Controls:</span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openModal('project-detail', { project, editMode: true })}
                              className="text-teal-700 hover:text-teal-900 font-bold flex items-center gap-1"
                            >
                              <Edit className="w-3 h-3" /> Edit
                            </button>
                            <button
                              onClick={() => deleteProject(project.id)}
                              className="text-rose-600 hover:text-rose-800 font-bold flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" /> Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
