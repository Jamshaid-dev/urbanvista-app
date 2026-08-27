'use client';

import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  Download,
  BarChart3
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { YearForecast, ROISimulationResult } from '@/types';
import { ScrollReveal } from '@/components/common/ScrollReveal';

export const ROICalculatorSection: React.FC = () => {
  const { formatPrice, openModal, showToast } = useApp();

  const [basePricePKR, setBasePricePKR] = useState<number>(48500000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [rentalYieldPercent, setRentalYieldPercent] = useState<number>(12.8);
  const [appreciationPercent, setAppreciationPercent] = useState<number>(11.5);
  const [maintenanceTaxPercent] = useState<number>(1.5);
  const [timeHorizonYears, setTimeHorizonYears] = useState<3 | 5 | 10>(5);
  const [planType, setPlanType] = useState<'milestone' | 'cash' | 'mortgage'>('milestone');

  const simulation: ROISimulationResult = useMemo(() => {
    const downPaymentAmount = (basePricePKR * downPaymentPercent) / 100;
    const yearlyBreakdown: YearForecast[] = [];

    let currentPropertyValue = basePricePKR;
    let cumulativeRental = 0;

    for (let yr = 1; yr <= timeHorizonYears; yr++) {
      currentPropertyValue = currentPropertyValue * (1 + appreciationPercent / 100);
      const grossRent = currentPropertyValue * (rentalYieldPercent / 100);
      const maintenanceTax = currentPropertyValue * (maintenanceTaxPercent / 100);
      const netRent = grossRent - maintenanceTax;

      cumulativeRental += netRent;
      const capitalAppreciation = currentPropertyValue - basePricePKR;
      const totalNetReturn = cumulativeRental + capitalAppreciation;
      const totalROIROIPercent = (totalNetReturn / basePricePKR) * 100;

      yearlyBreakdown.push({
        year: yr,
        propertyValue: Math.round(currentPropertyValue),
        rentalIncomeGross: Math.round(grossRent),
        maintenanceTaxCost: Math.round(maintenanceTax),
        netRentalIncome: Math.round(netRent),
        cumulativeRentalIncome: Math.round(cumulativeRental),
        capitalAppreciationTotal: Math.round(capitalAppreciation),
        totalNetReturn: Math.round(totalNetReturn),
        totalROIROIPercent: Number(totalROIROIPercent.toFixed(1)),
        remainingEquity: Math.round(currentPropertyValue)
      });
    }

    const endForecast = yearlyBreakdown[yearlyBreakdown.length - 1];
    const totalCapitalAppreciation = endForecast.propertyValue - basePricePKR;
    const totalNetGain = cumulativeRental + totalCapitalAppreciation;
    const totalROI = (totalNetGain / basePricePKR) * 100;
    const annualizedROI = totalROI / timeHorizonYears;
    const monthlyAverageRental = Math.round(cumulativeRental / (timeHorizonYears * 12));

    return {
      initialInvestment: downPaymentAmount,
      totalPaidOverPeriod: basePricePKR,
      propertyValueAtEnd: endForecast.propertyValue,
      totalCumulativeRental: Math.round(cumulativeRental),
      totalCapitalAppreciation: Math.round(totalCapitalAppreciation),
      netGainPKR: Math.round(totalNetGain),
      totalROIROIPercent: Number(totalROI.toFixed(1)),
      annualizedROIPercent: Number(annualizedROI.toFixed(1)),
      monthlyAverageRental,
      yearlyBreakdown
    };
  }, [
    basePricePKR,
    downPaymentPercent,
    rentalYieldPercent,
    appreciationPercent,
    maintenanceTaxPercent,
    timeHorizonYears
  ]);

  const presetProjects = [
    { label: 'Islamabad Margalla Vista', price: 48500000, yield: 12.8, app: 11.5, down: 20 },
    { label: 'Lahore DHA Raya Golf', price: 78000000, yield: 13.5, app: 13.0, down: 25 },
    { label: 'Karachi Clifton Marina', price: 94000000, yield: 14.8, app: 14.2, down: 20 },
    { label: 'Multan Royal Palm Luxury', price: 36000000, yield: 15.8, app: 16.5, down: 15 }
  ];

  const handlePrintSimulation = () => {
    openModal('roi-report', { simulation, basePricePKR, timeHorizonYears, planType });
    showToast('Simulation Sheet Generated', 'Ready to view, export, or print branded investor report.', 'success');
  };

  return (
    <section id="roi-section" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 space-y-12">
        {/* Header with Scroll Reveal */}
        <ScrollReveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/80 text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 border border-teal-500/30">
                <TrendingUp className="w-3.5 h-3.5" />
                Side-by-Side Financial Evaluation Engine
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Interactive Off-Plan ROI & Cash Flow Simulator
              </h2>
              <p className="text-slate-400 mt-2 max-w-2xl text-sm md:text-base">
                Calculate exact 3, 5, and 10-year net yields, capital appreciation curve, and developer 20/80 milestone cash outflow models.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-semibold mr-1">Load Project Preset:</span>
              {presetProjects.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setBasePricePKR(p.price);
                    setRentalYieldPercent(p.yield);
                    setAppreciationPercent(p.app);
                    setDownPaymentPercent(p.down);
                  }}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-semibold border border-slate-700 transition-all"
                >
                  {p.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Column with Scroll Reveal */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left" delay={150}>
              <div className="bg-slate-800/80 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-slate-700/80 space-y-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-700 pb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-teal-400" />
                    <span>Simulation Parameters</span>
                  </h3>
                  <span className="text-xs text-teal-400 font-bold bg-teal-950 px-2.5 py-1 rounded-full border border-teal-800">
                    Real-Time Recalculation
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Investment Horizon
                  </label>
                  <div className="grid grid-cols-3 gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-700">
                    {[3, 5, 10].map((yrs) => (
                      <button
                        key={yrs}
                        onClick={() => setTimeHorizonYears(yrs as any)}
                        className={`py-2 text-xs font-extrabold rounded-xl transition-all ${
                          timeHorizonYears === yrs
                            ? 'bg-teal-600 text-white shadow-md'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {yrs} Years Forecast
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-300">Property Base Price</span>
                    <span className="font-extrabold text-teal-300 text-sm">
                      {formatPrice(basePricePKR)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15000000}
                    max={200000000}
                    step={1000000}
                    value={basePricePKR}
                    onChange={(e) => setBasePricePKR(Number(e.target.value))}
                    className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>PKR 1.5 Cr</span>
                    <span>PKR 10 Cr</span>
                    <span>PKR 20 Cr</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-300">Down Payment / Booking %</span>
                    <span className="font-extrabold text-white text-sm">
                      {downPaymentPercent}% ({formatPrice((basePricePKR * downPaymentPercent) / 100)})
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={50}
                    step={5}
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>10% (Launch Token)</span>
                    <span>20% (Standard)</span>
                    <span>50% (Fast Possession)</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-300">Annual Rental Yield Forecast</span>
                    <span className="font-extrabold text-teal-400 text-sm">
                      {rentalYieldPercent}% / year
                    </span>
                  </div>
                  <input
                    type="range"
                    min={6}
                    max={20}
                    step={0.2}
                    value={rentalYieldPercent}
                    onChange={(e) => setRentalYieldPercent(Number(e.target.value))}
                    className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>6.0% (Prime Res)</span>
                    <span>12.8% (Off-Plan Avg)</span>
                    <span>20.0% (Commercial CBD)</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-300">Capital Appreciation Rate</span>
                    <span className="font-extrabold text-emerald-400 text-sm">
                      +{appreciationPercent}% / year
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={25}
                    step={0.5}
                    value={appreciationPercent}
                    onChange={(e) => setAppreciationPercent(Number(e.target.value))}
                    className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>4.0%</span>
                    <span>11.5% (Pakistan Avg)</span>
                    <span>25.0% (High Growth Multan/Punjab)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Financing & Payment Strategy
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setPlanType('milestone')}
                      className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all ${
                        planType === 'milestone'
                          ? 'bg-teal-700/80 border-teal-500 text-white'
                          : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      20/80 Milestones
                    </button>
                    <button
                      onClick={() => setPlanType('cash')}
                      className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all ${
                        planType === 'cash'
                          ? 'bg-teal-700/80 border-teal-500 text-white'
                          : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      Full Cash (Upfront)
                    </button>
                    <button
                      onClick={() => setPlanType('mortgage')}
                      className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all ${
                        planType === 'mortgage'
                          ? 'bg-teal-700/80 border-teal-500 text-white'
                          : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      Bank Islamic Financing
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Results Column with Scroll Reveal */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal direction="right" delay={200}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-teal-900/90 to-slate-900 p-5 rounded-3xl border border-teal-500/30 shadow-xl">
                  <span className="text-[11px] text-teal-300 font-bold uppercase tracking-wider block mb-1">
                    Total Net Gain ({timeHorizonYears} Yrs)
                  </span>
                  <span className="text-2xl font-black text-white block">
                    {formatPrice(simulation.netGainPKR)}
                  </span>
                  <span className="text-xs text-emerald-400 font-extrabold mt-1 block">
                    +{simulation.totalROIROIPercent}% Total Gain
                  </span>
                </div>

                <div className="bg-slate-800/90 p-5 rounded-3xl border border-slate-700 shadow-xl">
                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
                    Net Rental Cash Flow
                  </span>
                  <span className="text-2xl font-black text-teal-300 block">
                    {formatPrice(simulation.totalCumulativeRental)}
                  </span>
                  <span className="text-xs text-slate-400 font-medium mt-1 block">
                    Avg. {formatPrice(simulation.monthlyAverageRental)} / mo
                  </span>
                </div>

                <div className="bg-slate-800/90 p-5 rounded-3xl border border-slate-700 shadow-xl">
                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
                    Maturity Asset Value
                  </span>
                  <span className="text-2xl font-black text-emerald-300 block">
                    {formatPrice(simulation.propertyValueAtEnd)}
                  </span>
                  <span className="text-xs text-slate-400 font-medium mt-1 block">
                    Appreciation: +{formatPrice(simulation.totalCapitalAppreciation)}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={250}>
              <div className="bg-slate-800/80 backdrop-blur-md rounded-3xl p-6 border border-slate-700 shadow-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Year-by-Year Compound Equity Growth</h4>
                    <p className="text-xs text-slate-400">
                      Comparing Initial Purchase vs Rental Cash Flow + Capital Appreciation
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1 text-slate-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                      Property Valuation
                    </span>
                    <span className="flex items-center gap-1 text-slate-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      Cumulative Rent
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  {simulation.yearlyBreakdown.map((item) => {
                    const maxVal = simulation.yearlyBreakdown[simulation.yearlyBreakdown.length - 1].propertyValue * 1.1;
                    const propWidth = (item.propertyValue / maxVal) * 100;
                    const rentWidth = (item.cumulativeRentalIncome / maxVal) * 100;

                    return (
                      <div key={item.year} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-300">Year {item.year}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-teal-300 font-bold">
                              Value: {formatPrice(item.propertyValue)}
                            </span>
                            <span className="text-emerald-400 font-bold">
                              Rent: +{formatPrice(item.cumulativeRentalIncome)}
                            </span>
                            <span className="bg-teal-950 text-teal-300 px-2 py-0.5 rounded-md font-mono text-[10px] border border-teal-800">
                              +{item.totalROIROIPercent}% ROI
                            </span>
                          </div>
                        </div>

                        <div className="h-3 bg-slate-900 rounded-full overflow-hidden flex gap-0.5">
                          <div
                            style={{ width: `${propWidth}%` }}
                            className="h-full bg-gradient-to-r from-teal-600 to-cyan-500 transition-all duration-500 rounded-l-full"
                          />
                          <div
                            style={{ width: `${rentWidth}%` }}
                            className="h-full bg-emerald-400 transition-all duration-500 rounded-r-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs text-slate-400">
                    <span className="text-teal-400 font-bold">Audited Yield Formula:</span> Based on standard FBR Tax & CDA/LDA leasing contracts.
                  </div>

                  <button
                    onClick={handlePrintSimulation}
                    className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Generate Branded ROI Investment Sheet</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
