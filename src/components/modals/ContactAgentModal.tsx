'use client';

import React, { useState } from 'react';
import {
  X,
  MessageSquare,
  Phone,
  Mail,
  User,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const ContactAgentModal: React.FC = () => {
  const { activeModal, closeModal, modalPayload, submitLead, showToast } = useApp();

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [investmentBudget, setInvestmentBudget] = useState(50000000);
  const [preferredContactMethod, setPreferredContactMethod] = useState<'whatsapp' | 'phone' | 'email'>('whatsapp');
  const [message, setMessage] = useState('');

  if (activeModal !== 'contact-agent') return null;

  const project = modalPayload?.project;
  const agentId = modalPayload?.agentId || project?.agentId || 'agent-1';
  const agentName = modalPayload?.agentName || project?.agentName || 'Malik Hamza Khan';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitLead({
      agentId,
      projectId: project?.id || 'general-inquiry',
      projectTitle: project?.title || 'General Investment Consultation',
      clientName: clientName || 'Verified Investor Client',
      clientEmail: clientEmail || 'investor@gmail.com',
      clientPhone: clientPhone || '+92 300 1234567',
      investmentBudget: Number(investmentBudget),
      budgetCurrency: 'PKR',
      message: message || `Interested in ${project?.title || 'verified listings'} and 20/80 milestone schedules.`,
      preferredContactMethod
    });
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden relative">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-teal-950 p-6 text-white relative border-b border-teal-800/40">
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600/40 text-teal-300 flex items-center justify-center border border-teal-500/30 font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-teal-300 font-bold uppercase tracking-wider block">
                Direct Agent Dispatch
              </span>
              <h3 className="font-extrabold text-base text-white">
                Inquire with {agentName}
              </h3>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {project && (
            <div className="p-3 bg-teal-50 rounded-2xl border border-teal-200 text-teal-950">
              <span className="text-[10px] text-teal-700 font-bold uppercase block">Target Development</span>
              <div className="font-extrabold text-slate-900 text-sm">{project.title}</div>
              <div className="text-[11px] text-slate-600 mt-0.5">{project.specificLocation}</div>
            </div>
          )}

          <div>
            <label className="block font-bold text-slate-700 mb-1">Your Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Dr. Shahzad Farooq"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Phone / WhatsApp</label>
              <input
                type="text"
                required
                placeholder="+92 300 0000000"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="investor@domain.com"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Investment Budget (PKR)</label>
            <input
              type="number"
              step={1000000}
              value={investmentBudget}
              onChange={(e) => setInvestmentBudget(Number(e.target.value))}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-extrabold text-teal-800"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Preferred Contact Channel</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'whatsapp', label: 'WhatsApp' },
                { id: 'phone', label: 'Phone Call' },
                { id: 'email', label: 'Email' }
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setPreferredContactMethod(c.id as any)}
                  className={`py-1.5 rounded-lg font-bold border transition-all ${
                    preferredContactMethod === c.id
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Specific Inquiry / Notes</label>
            <textarea
              rows={2}
              placeholder="e.g. Interested in floor plans, 20/80 milestone breakdown, and viewing appointments."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium leading-relaxed"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <span>Dispatch Inquiry to Agent Inbox</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
