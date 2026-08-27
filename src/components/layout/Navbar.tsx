'use client';

import React, { useState } from 'react';
import {
  Building2,
  ShieldCheck,
  Briefcase,
  UserCheck,
  LogOut,
  Bookmark,
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    currentRole,
    setCurrentRole,
    logout,
    currency,
    setCurrency,
    bookmarkedProjectIds,
    openModal,
    activeTab,
    setActiveTab,
    isGeminiKeyConfigured
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'agents', label: 'Agents' },
    { id: 'roi', label: 'ROI Calculator' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all duration-200">
      
      {/* 🔴 TOP MICRO-BAR: ONLY VISIBLE TO SUPER ADMIN / OWNER */}
      {currentRole === 'super_admin' && (
        <div className="bg-slate-900 text-slate-300 text-[11px] font-medium py-1 px-4 sm:px-8 border-b border-slate-800">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            
            {/* Owner/Admin Indicator */}
            <div className="flex items-center gap-2.5">
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Owner Admin Control Panel
              </span>
              <span className="hidden md:inline text-slate-500">|</span>
              <span className="hidden md:inline text-slate-400">
                System Governance & API Management
              </span>
            </div>

            {/* Admin Controls */}
            <div className="flex items-center gap-3">
              {/* Gemini AI Status pill */}
              <button
                onClick={() => openModal('gemini-key')}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold transition-all ${
                  isGeminiKeyConfigured
                    ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-900'
                    : 'bg-amber-950/80 text-amber-300 border border-amber-500/30 hover:bg-amber-900'
                }`}
                title="Configure Google Gemini API Key"
              >
                <Cpu className="w-3 h-3" />
                <span>{isGeminiKeyConfigured ? 'Gemini AI: Connected' : 'Connect Gemini API Key'}</span>
              </button>

              {/* Currency Switcher */}
              <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
                <button
                  onClick={() => setCurrency('PKR')}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                    currency === 'PKR' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  PKR (₨)
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                    currency === 'USD' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  USD ($)
                </button>
              </div>

              {/* Quick RBAC Role Selector Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                  className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-0.5 rounded-lg border border-slate-700 text-[10px] font-semibold"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                  <span>Role: Super Admin</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {roleDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-52 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-1 z-50 text-xs">
                    <div className="px-3 py-1.5 border-b border-slate-800 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Switch Viewport Mode
                    </div>
                    <button
                      onClick={() => {
                        setCurrentRole('super_admin');
                        setRoleDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-slate-800 text-teal-400 font-bold bg-slate-800/50"
                    >
                      <ShieldCheck className="w-4 h-4 text-purple-400" />
                      <div>
                        <div>Super Admin (Owner)</div>
                        <div className="text-[10px] text-slate-400 font-normal">Platform Governance</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        setCurrentRole('agent');
                        setRoleDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-slate-800 text-slate-200"
                    >
                      <Briefcase className="w-4 h-4 text-teal-400" />
                      <div>
                        <div>Switch to Agent View</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        setCurrentRole('client');
                        setRoleDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-slate-800 text-slate-200"
                    >
                      <UserCheck className="w-4 h-4 text-cyan-400" />
                      <div>
                        <div>Switch to Client View</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        setCurrentRole('guest');
                        setRoleDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-slate-800 text-slate-400"
                    >
                      <LogOut className="w-4 h-4 text-slate-400" />
                      <div>Switch to Public Guest View</div>
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* MAIN NAVIGATION BAR (Publicly Visible) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center text-white shadow-md shadow-teal-700/20 group-hover:bg-teal-600 transition-colors">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="font-extrabold text-xl tracking-tight text-slate-900 flex items-center gap-0.5">
              <span>Urban</span>
              <span className="text-teal-700">Vista</span>
            </div>
            <div className="text-[10px] font-bold tracking-widest text-teal-700 uppercase -mt-1">
              ESTATES PORTAL
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`transition-colors py-1 relative ${
                activeTab === item.id
                  ? 'text-teal-800 font-bold'
                  : 'text-slate-600 hover:text-teal-700'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600 rounded-full" />
              )}
            </button>
          ))}

          {/* Role Dynamic Links */}
          {currentRole === 'super_admin' && (
            <button
              onClick={() => setActiveTab('admin-dashboard')}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                activeTab === 'admin-dashboard'
                  ? 'bg-purple-700 text-white'
                  : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Super Admin Panel
            </button>
          )}

          {currentRole === 'agent' && (
            <button
              onClick={() => setActiveTab('agent-dashboard')}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                activeTab === 'agent-dashboard'
                  ? 'bg-teal-700 text-white'
                  : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Agent Dashboard
            </button>
          )}

          {currentRole === 'client' && (
            <button
              onClick={() => setActiveTab('client-dashboard')}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                activeTab === 'client-dashboard'
                  ? 'bg-cyan-700 text-white'
                  : 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              Investor Workspace
            </button>
          )}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => setActiveTab('client-dashboard')}
            className="relative p-2 text-slate-600 hover:text-teal-700 hover:bg-slate-50 rounded-full transition-colors"
            title="Saved Projects Watchlist"
          >
            <Bookmark className="w-5 h-5" />
            {bookmarkedProjectIds.length > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-teal-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {bookmarkedProjectIds.length}
              </span>
            )}
          </button>

          {currentUser ? (
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/80 rounded-full px-3 py-1">
              <div className="w-7 h-7 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center uppercase">
                {currentUser.name.charAt(0)}
              </div>
              <div className="text-left hidden lg:block">
                <div className="text-xs font-bold text-slate-800 truncate max-w-[120px]">
                  {currentUser.name.split(' ')[0]}
                </div>
                <div className="text-[10px] text-teal-700 font-semibold capitalize">
                  {currentRole.replace('_', ' ')}
                </div>
              </div>
              <button
                onClick={logout}
                className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                title="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => openModal('auth', { mode: 'login' })}
                className="px-5 py-2 rounded-full text-sm font-semibold text-slate-800 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all shadow-xs"
              >
                Log in
              </button>

              <button
                onClick={() => openModal('auth', { mode: 'register' })}
                className="px-6 py-2 rounded-full text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 transition-all shadow-md shadow-teal-700/20"
              >
                Register
              </button>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-teal-700 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3 shadow-xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as any);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left py-2 text-base font-semibold ${
                activeTab === item.id ? 'text-teal-700' : 'text-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
            <button
              onClick={() => {
                openModal('auth', { mode: 'login' });
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2.5 rounded-full text-sm font-semibold text-slate-800 border border-slate-200"
            >
              Log in
            </button>
            <button
              onClick={() => {
                openModal('auth', { mode: 'register' });
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2.5 rounded-full text-sm font-semibold text-white bg-teal-700"
            >
              Register
            </button>
          </div>
        </div>
      )}
    </header>
  );
};