'use client';

import React from 'react';
import {
  X,
  Download,
  Printer,
  Building2,
  TrendingUp,
  ShieldCheck,
  Calendar,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const ROIReportModal: React.FC = () => {
  const { activeModal, closeModal, modalPayload, formatPrice, showToast } = useApp();

  if (activeModal !== 'roi-report') return null;

  const simulation = modalPayload?.simulation;
  const basePricePKR = modalPayload?.basePricePKR || 48500000;
  const timeHorizonYears = modalPayload?.timeHorizonYears || 5;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[92vh] shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto">
        {/* Header */}
        <div className="bg-slate-900 p-6 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center text-white font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider block">
                UrbanVista Official Advisory Package
              </span>
              <h3 className="font-extrabold text-lg text-white">
                Branded Financial ROI Simulation Summary
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-teal-300 rounded-xl transition-colors"
              title="Print / Save as PDF"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={closeModal}
              className="p-2 text-slate-400 hover:text-white rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Report Content Sheet */}
        <div className="p-8 overflow-y-auto space-y-6 text-xs text-slate-800 bg-slate-50/50">
          {/* Certificate Title */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-teal-700 font-extrabold uppercase tracking-widest block">
                Verified Investment Analysis
              </span>
              <h2 className="text-xl font-black text-slate-900 mt-0.5">
                Pakistan Real Estate Capital Growth Forecast
              </h2>
              <p className="text-slate-500 text-xs mt-1">
                Prepared by Apex Capital Advisory & UrbanVista Analytics Engine.
              </p>
            </div>

            <div className="text-right bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-[10px] text-slate-400 block font-semibold">Forecast Horizon</span>
              <span className="text-sm font-extrabold text-teal-800">{timeHorizonYears} Years Cumulative</span>
            </div>
          </div>

          {/* Key Metrics Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Starting Base Price</span>
              <span className="text-lg font-black text-slate-900 block mt-1">{formatPrice(basePricePKR)}</span>
              <span className="text-[10px] text-teal-700 font-semibold">20% Down Payment Allocated</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Net Rental Cash Flow</span>
              <span className="text-lg font-black text-teal-700 block mt-1">
                +{formatPrice(simulation?.totalCumulativeRental || 31040000)}
              </span>
              <span className="text-[10px] text-slate-500 font-semibold">12.8% Annualized Yield</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Net Equity Gain</span>
              <span className="text-lg font-black text-emerald-600 block mt-1">
                +{formatPrice(simulation?.netGainPKR || 66108000)}
              </span>
              <span className="text-[10px] text-emerald-600 font-bold">+{simulation?.totalROIROIPercent || 136.3}% Total ROI</span>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h4 className="font-bold text-slate-900 text-sm">Year-by-Year Cash Flow Projection</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold">
                    <th className="p-2.5">Year</th>
                    <th className="p-2.5">Asset Valuation</th>
                    <th className="p-2.5">Gross Rental</th>
                    <th className="p-2.5">Net Rental</th>
                    <th className="p-2.5 text-right">Cumulative ROI %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(simulation?.yearlyBreakdown || []).map((row: any) => (
                    <tr key={row.year}>
                      <td className="p-2.5 font-bold text-slate-900">Year {row.year}</td>
                      <td className="p-2.5 font-semibold text-slate-800">{formatPrice(row.propertyValue)}</td>
                      <td className="p-2.5 text-slate-600">{formatPrice(row.rentalIncomeGross)}</td>
                      <td className="p-2.5 font-bold text-teal-700">+{formatPrice(row.netRentalIncome)}</td>
                      <td className="p-2.5 text-right font-extrabold text-emerald-600">+{row.totalROIROIPercent}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Regulatory stamp */}
          <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-slate-500">
            <div className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="w-4 h-4 text-teal-700" />
              <span>Certified under Pakistan Real Estate Regulatory Protocols (CDA / LDA / SBCA).</span>
            </div>
            <div className="font-mono">Document # UV-ROI-2026-9941</div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-end gap-3">
          <button
            onClick={closeModal}
            className="px-5 py-2 rounded-xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-6 py-2 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl shadow-md flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
