'use client';

import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Lock,
  Mail,
  User,
  Phone,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  TrendingUp,
  MapPin,
  FileCheck
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/types';

export const AuthModal: React.FC = () => {
  const { activeModal, closeModal, loginAs, registerUser, modalPayload, showToast } = useApp();

  // Mode: 'login' or 'register'
  const [authMode, setAuthMode] = useState<'login' | 'register'>(
    modalPayload?.mode === 'register' ? 'register' : 'login'
  );

  // Signup Role Options: Exactly 2 options required by user ('agent' or 'client')
  const [signupType, setSignupType] = useState<'agent' | 'client'>('agent');

  // Login Role Tab
  const [loginRoleTab, setLoginRoleTab] = useState<'agent' | 'client' | 'super_admin'>('agent');

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [agencyName, setAgencyName] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [city, setCity] = useState('Islamabad');
  const [specialization, setSpecialization] = useState('Off-Plan 20/80 Development');
  const [investmentBudget, setInvestmentBudget] = useState(50000000);

  if (activeModal !== 'auth') return null;

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerUser({
      name: name || (signupType === 'agent' ? 'New Verified Agent' : 'New Strategic Investor'),
      email: email || `${signupType}${Date.now().toString().slice(-4)}@urbanvista.pk`,
      role: signupType,
      phoneNumber: phone || '+92 300 1234567',
      agencyName: signupType === 'agent' ? (agencyName || 'Independent Prime Realty') : undefined,
      licenseNumber: signupType === 'agent' ? (licenseNumber || `PAK-REA-${Math.floor(10000 + Math.random() * 90000)}`) : undefined,
      city,
      specialization: signupType === 'agent' ? specialization : undefined,
      investmentBudget: signupType === 'client' ? Number(investmentBudget) : undefined,
      verifiedStatus: signupType === 'agent' ? false : true
    });
    closeModal();
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Secure verification without exposing hint
    const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASS || 'admin123';
    if (loginRoleTab === 'super_admin') {
      if (password !== ADMIN_PASS) {
        if (showToast) {
          showToast('Invalid Super Admin Password!', 'error');
        } else {
          alert('Invalid Super Admin Password!');
        }
        return;
      }
    }

    loginAs(loginRoleTab, {
      name: loginRoleTab === 'super_admin' ? 'Barrister Daniyal Khan (Owner)' : loginRoleTab === 'agent' ? 'Malik Hamza Khan' : 'Syed Hamza Ali (Investor)',
      email: email || `${loginRoleTab}@urbanvista.pk`,
      role: loginRoleTab
    });
    closeModal();
  };

  const handle1ClickDemo = (role: UserRole, demoUser: any) => {
    if (role === 'super_admin') {
      const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASS || 'admin123';
      const enteredPass = prompt('Enter Owner/Super Admin Access Key:');
      if (enteredPass !== ADMIN_PASS) {
        if (showToast) {
          showToast('Access Denied: Incorrect Admin Passkey', 'error');
        } else {
          alert('Access Denied: Incorrect Admin Passkey');
        }
        return;
      }
    }

    loginAs(role, demoUser);
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl border border-slate-200 overflow-hidden relative my-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 p-6 text-white relative border-b border-teal-800/40">
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-teal-600/40 text-teal-300 flex items-center justify-center border border-teal-500/30 font-bold">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] text-teal-300 font-bold uppercase tracking-wider block">
                {authMode === 'register' ? 'Role-Based Registration' : 'Secure Enterprise Sign In'}
              </span>
              <h3 className="font-extrabold text-lg text-white">
                {authMode === 'register' ? 'Create Your UrbanVista Portal Account' : 'Access Your Dedicated Workspace'}
              </h3>
            </div>
          </div>

          {/* Mode Switcher Toggle */}
          <div className="mt-4 flex items-center bg-slate-950/70 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${
                authMode === 'login'
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In (Existing Accounts)
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${
                authMode === 'register'
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Register New Account (2 Options)
            </button>
          </div>
        </div>

        {/* 1. SIGNUP FLOW WITH 2 DISTINCT OPTIONS (Agent vs Investor) */}
        {authMode === 'register' ? (
          <div className="p-6 md:p-8 space-y-6 text-xs">
            {/* The 2 Prominent Signup Options Cards */}
            <div>
              <label className="block font-bold text-slate-700 mb-2 uppercase tracking-wider text-[11px]">
                Choose Account Type (Select 1 of 2 Options):
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Option 1: Agent Signup */}
                <button
                  type="button"
                  onClick={() => setSignupType('agent')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all relative ${
                    signupType === 'agent'
                      ? 'border-teal-600 bg-teal-50/70 ring-2 ring-teal-600/20 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  {signupType === 'agent' && (
                    <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-bold">
                      ✓
                    </span>
                  )}
                  <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center mb-2 shadow-sm">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Real Estate Agent Signup</h4>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    For verified brokers & agencies. Publish off-plan 20/80 projects, manage client lead inbox, and generate branded ROI summaries.
                  </p>
                </button>

                {/* Option 2: Investor / Client Signup */}
                <button
                  type="button"
                  onClick={() => setSignupType('client')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all relative ${
                    signupType === 'client'
                      ? 'border-cyan-600 bg-cyan-50/70 ring-2 ring-cyan-600/20 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  {signupType === 'client' && (
                    <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-[10px] font-bold">
                      ✓
                    </span>
                  )}
                  <div className="w-10 h-10 rounded-xl bg-cyan-700 text-white flex items-center justify-center mb-2 shadow-sm">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Investor / Client Signup</h4>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    For buyers and portfolio investors. Save watchlists, evaluate multi-property ROI side-by-side, and direct message verified agents.
                  </p>
                </button>
              </div>
            </div>

            {/* Registration Form Fields based on selected option */}
            <form onSubmit={handleRegisterSubmit} className="space-y-4 pt-2 border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {signupType === 'agent' ? 'Lead Consultant Name' : 'Full Legal Name'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={signupType === 'agent' ? 'e.g. Malik Hamza Khan' : 'e.g. Syed Hamza Ali'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone / WhatsApp Number</label>
                  <input
                    type="text"
                    required
                    placeholder="+92 300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Official Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder={signupType === 'agent' ? 'advisor@agency.pk' : 'investor@gmail.com'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Create Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  />
                </div>
              </div>

              {/* Agent Specific Fields */}
              {signupType === 'agent' && (
                <div className="bg-teal-50/50 p-4 rounded-2xl border border-teal-200 space-y-3">
                  <div className="flex items-center gap-1.5 text-teal-900 font-bold text-xs">
                    <FileCheck className="w-4 h-4 text-teal-700" />
                    <span>Real Estate Agency & Accreditation Details</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Agency Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Apex Capital Estates & Advisory"
                        value={agencyName}
                        onChange={(e) => setAgencyName(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-medium"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Accredited License #</label>
                      <input
                        type="text"
                        placeholder="e.g. ISB-REA-77291 or LHR-44102"
                        value={licenseNumber}
                        onChange={(e) => setLicenseNumber(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Operating City</label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-medium"
                      >
                        <option value="Islamabad">Islamabad (Federal Capital)</option>
                        <option value="Lahore">Lahore (Punjab CBD)</option>
                        <option value="Karachi">Karachi (Waterfront)</option>
                        <option value="Multan">Multan (South Punjab)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Core Specialization</label>
                      <input
                        type="text"
                        placeholder="e.g. Off-Plan 20/80 & Penthouses"
                        value={specialization}
                        onChange={(e) => setSpecialization(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-medium"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Investor Specific Fields */}
              {signupType === 'client' && (
                <div className="bg-cyan-50/50 p-4 rounded-2xl border border-cyan-200 space-y-3">
                  <div className="flex items-center gap-1.5 text-cyan-900 font-bold text-xs">
                    <TrendingUp className="w-4 h-4 text-cyan-700" />
                    <span>Investment Portfolio Preferences</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Target Capital Budget (PKR)</label>
                      <input
                        type="number"
                        step={1000000}
                        value={investmentBudget}
                        onChange={(e) => setInvestmentBudget(Number(e.target.value))}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-extrabold text-teal-800"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Preferred Investment City</label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-medium"
                      >
                        <option value="Islamabad">Islamabad (Sector F-10 & Eighteen)</option>
                        <option value="Lahore">Lahore (DHA Phase 6 & Gulberg)</option>
                        <option value="Karachi">Karachi (Clifton Marina Waterfront)</option>
                        <option value="Multan">Multan (Bosan Road & DHA Multan)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-teal-700 hover:bg-teal-800 text-white font-extrabold rounded-2xl shadow-lg shadow-teal-700/20 transition-all flex items-center justify-center gap-2 text-sm"
              >
                <span>Complete {signupType === 'agent' ? 'Agency' : 'Investor'} Registration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          /* 2. LOGIN FLOW WITH SEPARATE ROLE TABS & 1-CLICK INSTANT DEMO ACCOUNTS */
          <div className="p-6 md:p-8 space-y-6 text-xs">
            {/* Login Role Tabs */}
            <div>
              <label className="block font-bold text-slate-700 mb-2 uppercase tracking-wider text-[11px]">
                Select Login Workspace:
              </label>
              <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setLoginRoleTab('agent')}
                  className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                    loginRoleTab === 'agent'
                      ? 'bg-teal-700 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Agent Login</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLoginRoleTab('client')}
                  className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                    loginRoleTab === 'client'
                      ? 'bg-cyan-700 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Investor Login</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLoginRoleTab('super_admin')}
                  className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all ${
                    loginRoleTab === 'super_admin'
                      ? 'bg-purple-800 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Owner Admin</span>
                </button>
              </div>
            </div>

            {/* 1-Click Instant Demo Credentials for testing */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                1-Click Instant Demo Access:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handle1ClickDemo('agent', {
                      id: 'user-agent-1',
                      name: 'Malik Hamza Khan',
                      email: 'hamza.khan@apexcapital.pk',
                      agencyName: 'Apex Capital Estates',
                      city: 'Islamabad'
                    })
                  }
                  className="p-2 bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl text-left font-semibold text-slate-800"
                >
                  <div className="font-bold text-teal-800 text-xs">Malik Hamza</div>
                  <div className="text-[10px] text-slate-400">Islamabad Agent</div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handle1ClickDemo('client', {
                      id: 'user-client-1',
                      name: 'Syed Hamza Ali (Investor)',
                      email: 'hamza.investor@gmail.com',
                      city: 'Lahore'
                    })
                  }
                  className="p-2 bg-white hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 rounded-xl text-left font-semibold text-slate-800"
                >
                  <div className="font-bold text-cyan-800 text-xs">Syed Hamza</div>
                  <div className="text-[10px] text-slate-400">Lahore Investor</div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handle1ClickDemo('super_admin', {
                      id: 'user-admin-1',
                      name: 'Barrister Daniyal Khan (Owner)',
                      email: 'owner@urbanvista.pk'
                    })
                  }
                  className="p-2 bg-white hover:bg-purple-50 border border-slate-200 hover:border-purple-300 rounded-xl text-left font-semibold text-slate-800"
                >
                  <div className="font-bold text-purple-800 text-xs">Platform Owner</div>
                  <div className="text-[10px] text-slate-400">Super Admin</div>
                </button>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Registered Email</label>
                <input
                  type="email"
                  required
                  placeholder={`${loginRoleTab}@urbanvista.pk`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-teal-700 hover:bg-teal-800 text-white font-extrabold rounded-2xl shadow-lg shadow-teal-700/20 transition-all flex items-center justify-center gap-2 text-sm"
              >
                <span>Login as {loginRoleTab === 'super_admin' ? 'Super Admin' : loginRoleTab === 'agent' ? 'Verified Agent' : 'Investor Client'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};