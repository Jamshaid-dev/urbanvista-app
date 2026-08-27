'use client';

import React, { useState } from 'react';
import { PAKISTAN_CITIES_DATA } from '@/data/initialData';
import { MapPin, TrendingUp, Building, ArrowUpRight, CheckCircle2, Shield } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ScrollReveal } from '@/components/common/ScrollReveal';

interface CityShowcaseProps {
  onSelectCityFilter?: (city: string) => void;
}

export const CityShowcase: React.FC<CityShowcaseProps> = ({ onSelectCityFilter }) => {
  const [selectedCityId, setSelectedCityId] = useState<string>('islamabad');

  const activeCity = PAKISTAN_CITIES_DATA.find((c) => c.id === selectedCityId) || PAKISTAN_CITIES_DATA[0];

  const handleCityClick = (city: typeof PAKISTAN_CITIES_DATA[0]) => {
    setSelectedCityId(city.id);
    if (onSelectCityFilter) {
      onSelectCityFilter(city.name);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white via-slate-50/50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section Header with Scroll Reveal */}
        <ScrollReveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
                <MapPin className="w-3.5 h-3.5" />
                Strategic High-Growth Hubs
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                4 Major Real Estate Corridors of Pakistan
              </h2>
              <p className="text-slate-600 mt-2 max-w-2xl text-sm md:text-base">
                Explore sovereign-grade capital growth and verified off-plan developments across Pakistan’s top four metropolitan markets: Islamabad, Lahore, Karachi, and Multan.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Government & Authority Verified:</span>
              <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
                CDA · LDA · SBCA · MDA / DHA
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* 4 City Pills Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PAKISTAN_CITIES_DATA.map((city, idx) => {
            const isSelected = selectedCityId === city.id;
            return (
              <ScrollReveal key={city.id} delay={idx * 120} direction="up">
                <button
                  onClick={() => handleCityClick(city)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                    isSelected
                      ? 'bg-white border-teal-600 shadow-xl shadow-teal-900/10 ring-2 ring-teal-600/20'
                      : 'bg-white/80 hover:bg-white border-slate-200/80 hover:border-teal-300 hover:shadow-md'
                  }`}
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${city.tagColor}`} />

                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{city.name}</h3>
                      <p className="text-xs text-slate-500 font-medium">{city.subtitle}</p>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                        isSelected ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Rental Yield</span>
                      <span className="font-extrabold text-teal-700">{city.avgYield}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 block text-[10px]">Capital Growth</span>
                      <span className="font-extrabold text-emerald-600">{city.growthRate}</span>
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Selected City Deep-Dive Card with Scroll Reveal */}
        <ScrollReveal direction="up" delay={200}>
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-xl shadow-slate-900/5 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-teal-100/80 text-teal-900 font-bold text-xs rounded-full">
                    {activeCity.heroTag}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
                    <Shield className="w-3.5 h-3.5 text-teal-600" />
                    NOC Approved Masterplans
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Investment Outlook in {activeCity.name}
                </h3>

                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {activeCity.description}
                </p>

                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    Prime Investment Hotspots & Sectors:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeCity.topLocations.map((loc, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-teal-50 hover:text-teal-800 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200/80 transition-colors"
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-2xl p-6 shadow-xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-xs text-teal-400 font-semibold block uppercase">Market Benchmark</span>
                    <span className="text-xl font-bold text-white">{activeCity.name} Real Estate</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/50">
                    <span className="text-[11px] text-slate-400 block">Avg. Net Yield</span>
                    <span className="text-lg font-extrabold text-teal-300">{activeCity.avgYield}</span>
                  </div>
                  <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/50">
                    <span className="text-[11px] text-slate-400 block">Appreciation / Yr</span>
                    <span className="text-lg font-extrabold text-emerald-400">{activeCity.growthRate}</span>
                  </div>
                  <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/50">
                    <span className="text-[11px] text-slate-400 block">Active Listings</span>
                    <span className="text-lg font-extrabold text-white">{activeCity.activeProjectsCount}+ Projects</span>
                  </div>
                  <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/50">
                    <span className="text-[11px] text-slate-400 block">Entry Point</span>
                    <span className="text-lg font-extrabold text-amber-300">{activeCity.minPrice}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (onSelectCityFilter) {
                      onSelectCityFilter(activeCity.name);
                    }
                    const el = document.getElementById('projects-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20"
                >
                  <span>Browse {activeCity.name} Verified Listings</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
