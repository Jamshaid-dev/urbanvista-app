'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Building2,
  Users,
  MessageSquare,
  TrendingUp,
  Activity,
  CheckCircle,
  XCircle,
  Trash2,
  Edit,
  Plus,
  RefreshCw,
  Search,
  Key,
  Shield,
  FileCheck,
  UserCheck,
  Briefcase,
  Lock,
  Unlock,
  Eye,
  Calendar,
  MapPin,
  Clock
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProjectListing, AgentProfile, SystemAuditLog, User } from '@/types';

export const SuperAdminDashboard: React.FC = () => {
  const {
    users,
    updateUserStatus,
    deleteUser,
    projects,
    agents,
    leads,
    auditLogs,
    verifyAgent,
    deleteProject,
    openModal,
    resetAllDataToDefault,
    formatPrice,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'users' | 'metrics' | 'agents' | 'projects' | 'leads' | 'logs'>('users');
  const [searchUser, setSearchUser] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'ALL' | 'agent' | 'client' | 'super_admin'>('ALL');
  const [searchAgent, setSearchAgent] = useState('');

  // Global calculations
  const totalGMVPKR = projects.reduce((acc, p) => acc + p.basePricePKR, 0);
  const verifiedAgentsCount = agents.filter((a) => a.verifiedStatus).length;
  const newLeadsCount = leads.filter((l) => l.status === 'NEW').length;
  const activeUsersCount = users.filter((u) => u.accountStatus === 'ACTIVE').length;

  // Filter users dynamically
  const filteredUsers = users.filter((u) => {
    if (userRoleFilter !== 'ALL' && u.role !== userRoleFilter) return false;
    if (searchUser.trim()) {
      const q = searchUser.toLowerCase();
      const matchName = u.name.toLowerCase().includes(q);
      const matchEmail = u.email.toLowerCase().includes(q);
      const matchAgency = u.agencyName?.toLowerCase().includes(q);
      const matchCity = u.city?.toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchAgency && !matchCity) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-white py-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-teal-950 rounded-3xl p-6 md:p-8 border border-purple-800/40 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-600/30 text-purple-400 flex items-center justify-center border border-purple-500/40 shadow-lg">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold uppercase tracking-wider border border-purple-500/30">
                  Owner Access Only • Super Admin Panel
                </span>
                <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                  UrbanVista Platform Governance
                </h1>
              </div>
            </div>
            <p className="text-slate-400 text-xs md:text-sm max-w-xl">
              Real-time multi-tenant user tracking, active session monitoring, agent accreditation, and ACID database audit logs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700 text-right">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase">Real-Time User Sync</span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 justify-end">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {users.length} Registered Accounts Live
              </span>
            </div>

            <button
              onClick={resetAllDataToDefault}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all shadow-sm"
              title="Restore demo users, projects, verified agents, and logs to pristine defaults"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset State</span>
            </button>
          </div>
        </div>

        {/* Global KPI Metrics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 shadow-lg">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span className="font-bold uppercase tracking-wider">Total Registered Users</span>
              <Users className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-black text-white">{users.length} Users</div>
            <div className="text-[11px] text-emerald-400 font-semibold mt-1">
              {activeUsersCount} Active Sessions in Real-Time
            </div>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 shadow-lg">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span className="font-bold uppercase tracking-wider">Total Platform GMV</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-white">{formatPrice(totalGMVPKR)}</div>
            <div className="text-[11px] text-emerald-400 font-semibold mt-1">Across 6 Prime Masterplans</div>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 shadow-lg">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span className="font-bold uppercase tracking-wider">Verified Agents</span>
              <Briefcase className="w-4 h-4 text-teal-400" />
            </div>
            <div className="text-2xl font-black text-white">
              {verifiedAgentsCount} / {agents.length}
            </div>
            <div className="text-[11px] text-teal-400 font-semibold mt-1">Accredited Agency Partners</div>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 shadow-lg">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span className="font-bold uppercase tracking-wider">Platform Leads Volume</span>
              <MessageSquare className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-black text-white">{leads.length} Inquiries</div>
            <div className="text-[11px] text-cyan-400 font-semibold mt-1">{newLeadsCount} Pending Agent Response</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
          {[
            { id: 'users', label: `Real-Time Users Directory (${users.length})` },
            { id: 'agents', label: `Agent Verification (${agents.length})` },
            { id: 'projects', label: `Global Project Audit (${projects.length})` },
            { id: 'leads', label: `Client Leads Stream (${leads.length})` },
            { id: 'logs', label: `System Audit Logs (${auditLogs.length})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: REAL-TIME USERS DIRECTORY & LIVE SESSION TRACKING (User Strict Requirement) */}
        {activeTab === 'users' && (
          <div className="bg-slate-800/80 rounded-3xl p-6 md:p-8 border border-slate-700 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-teal-400" />
                  <span>Real-Time Registered Users & Active Sessions</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Every user who signs up or logs in appears here with complete well-arranged details.
                </p>
              </div>

              {/* Search & Role Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search name, email, city..."
                    value={searchUser}
                    onChange={(e) => setSearchUser(e.target.value)}
                    className="pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div className="flex items-center bg-slate-900 p-0.5 rounded-xl border border-slate-700 text-xs">
                  {['ALL', 'agent', 'client', 'super_admin'].map((role) => (
                    <button
                      key={role}
                      onClick={() => setUserRoleFilter(role as any)}
                      className={`px-2.5 py-1 rounded-lg font-bold uppercase text-[10px] transition-all ${
                        userRoleFilter === role
                          ? 'bg-teal-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {role === 'ALL' ? 'All Roles' : role === 'super_admin' ? 'Owner' : role}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Well-Arranged Users Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-700 bg-slate-900/60 text-slate-400 uppercase font-semibold">
                    <th className="p-3">User & Contact</th>
                    <th className="p-3">Platform Role</th>
                    <th className="p-3">Agency / Budget Details</th>
                    <th className="p-3">Location & IP</th>
                    <th className="p-3">Last Login Time</th>
                    <th className="p-3">Account Status</th>
                    <th className="p-3 text-right">Owner Governance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-900/40 transition-colors">
                      {/* Name & Avatar */}
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-slate-800 text-white font-bold flex items-center justify-center flex-shrink-0 text-xs uppercase shadow-sm">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-white text-sm">{user.name}</div>
                            <div className="text-slate-400 text-[11px]">{user.email}</div>
                            {user.phoneNumber && (
                              <div className="text-teal-400 text-[10px] font-mono">{user.phoneNumber}</div>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="p-3">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase border ${
                            user.role === 'super_admin'
                              ? 'bg-purple-950 text-purple-300 border-purple-800'
                              : user.role === 'agent'
                              ? 'bg-teal-950 text-teal-300 border-teal-800'
                              : 'bg-cyan-950 text-cyan-300 border-cyan-800'
                          }`}
                        >
                          {user.role === 'super_admin' ? 'Super Admin (Owner)' : user.role === 'agent' ? 'Verified Agent' : 'Client Investor'}
                        </span>
                      </td>

                      {/* Agency / Budget */}
                      <td className="p-3">
                        {user.role === 'agent' ? (
                          <div>
                            <div className="font-bold text-slate-200">{user.agencyName || 'Independent'}</div>
                            <div className="text-[10px] font-mono text-teal-400">{user.licenseNumber || 'N/A'}</div>
                          </div>
                        ) : user.role === 'client' ? (
                          <div>
                            <div className="text-slate-400 text-[10px]">Target Budget:</div>
                            <div className="font-extrabold text-emerald-400">
                              PKR {(user.investmentBudget || 50000000).toLocaleString()}
                            </div>
                          </div>
                        ) : (
                          <div className="text-purple-300 font-bold">Platform Superuser</div>
                        )}
                      </td>

                      {/* Location & IP */}
                      <td className="p-3">
                        <div className="text-slate-300 font-semibold">{user.city || 'Islamabad'}</div>
                        <div className="text-[10px] font-mono text-slate-500">{user.ipAddress}</div>
                      </td>

                      {/* Last Login */}
                      <td className="p-3">
                        <div className="flex items-center gap-1 text-slate-300">
                          <Clock className="w-3 h-3 text-teal-400" />
                          <span>{new Date(user.lastLoginTime || user.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {new Date(user.lastLoginTime || user.createdAt).toLocaleDateString()}
                        </div>
                      </td>

                      {/* Account Status */}
                      <td className="p-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            user.accountStatus === 'ACTIVE'
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                              : user.accountStatus === 'PENDING'
                              ? 'bg-amber-950 text-amber-300 border border-amber-800'
                              : 'bg-rose-950 text-rose-300 border border-rose-800'
                          }`}
                        >
                          {user.accountStatus}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {user.role !== 'super_admin' && (
                            <>
                              <button
                                onClick={() =>
                                  updateUserStatus(
                                    user.id,
                                    user.accountStatus === 'ACTIVE' ? 'FROZEN' : 'ACTIVE'
                                  )
                                }
                                className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                                  user.accountStatus === 'ACTIVE'
                                    ? 'bg-slate-800 hover:bg-amber-900/60 text-amber-400'
                                    : 'bg-slate-800 hover:bg-emerald-900/60 text-emerald-400'
                                }`}
                                title={user.accountStatus === 'ACTIVE' ? 'Freeze Account' : 'Reactivate Account'}
                              >
                                {user.accountStatus === 'ACTIVE' ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                              </button>

                              <button
                                onClick={() => deleteUser(user.id)}
                                className="p-1.5 bg-slate-800 hover:bg-rose-900/60 text-rose-400 rounded-lg transition-all"
                                title="Delete user"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Agents Management */}
        {activeTab === 'agents' && (
          <div className="bg-slate-800/80 rounded-3xl p-6 border border-slate-700 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-lg font-bold text-white">Agent Directory & License Governance</h3>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search license # or agent..."
                  value={searchAgent}
                  onChange={(e) => setSearchAgent(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-400 uppercase font-semibold">
                    <th className="pb-3">Agent & Agency</th>
                    <th className="pb-3">License Number</th>
                    <th className="pb-3">City Region</th>
                    <th className="pb-3">Active Listings</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {agents.map((agent) => (
                    <tr key={agent.id} className="hover:bg-slate-900/50">
                      <td className="py-3 flex items-center gap-3">
                        <img
                          src={agent.profileImageUrl}
                          alt={agent.name}
                          className="w-8 h-8 rounded-lg object-cover"
                        />
                        <div>
                          <div className="font-bold text-white">{agent.name}</div>
                          <div className="text-slate-400 text-[10px]">{agent.agencyName}</div>
                        </div>
                      </td>
                      <td className="py-3 font-mono text-teal-400">{agent.licenseNumber}</td>
                      <td className="py-3 text-slate-300">{agent.city}</td>
                      <td className="py-3 font-bold text-white">{agent.activeListingsCount} Projects</td>
                      <td className="py-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            agent.verifiedStatus
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                              : 'bg-rose-950 text-rose-300 border border-rose-800'
                          }`}
                        >
                          {agent.verifiedStatus ? 'Approved' : 'Unverified'}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => verifyAgent(agent.id, !agent.verifiedStatus)}
                          className={`px-3 py-1 rounded-lg font-bold text-xs ${
                            agent.verifiedStatus
                              ? 'bg-rose-900/80 hover:bg-rose-800 text-white'
                              : 'bg-teal-700 hover:bg-teal-600 text-white'
                          }`}
                        >
                          {agent.verifiedStatus ? 'Revoke License' : 'Verify & Approve'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Projects Audit */}
        {activeTab === 'projects' && (
          <div className="bg-slate-800/80 rounded-3xl p-6 border border-slate-700 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">Global Content & Listing Audit</h3>
                <p className="text-xs text-slate-400">Total 6 Flagship Pakistani Developments</p>
              </div>
              <button
                onClick={() => openModal('project-detail', { createMode: true })}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Publish New Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-slate-900 rounded-2xl p-4 border border-slate-700 space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-32 rounded-xl overflow-hidden mb-3">
                      <img
                        src={project.mainImage}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900/90 text-white text-[10px] font-bold rounded-md">
                        {project.city}
                      </span>
                    </div>

                    <h4 className="font-bold text-white text-sm line-clamp-1">{project.title}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">{project.description}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 block">Base Price</span>
                      <span className="text-xs font-bold text-teal-300">{formatPrice(project.basePricePKR)}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openModal('project-detail', { project, editMode: true })}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-teal-400 rounded-lg"
                        title="Edit Project"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteProject(project.id)}
                        className="p-1.5 bg-slate-800 hover:bg-rose-900/80 text-rose-400 rounded-lg"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Leads Stream */}
        {activeTab === 'leads' && (
          <div className="bg-slate-800/80 rounded-3xl p-6 border border-slate-700 space-y-6">
            <h3 className="text-lg font-bold text-white">All Platform Lead Inquiries</h3>
            <div className="space-y-3">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="p-4 bg-slate-900 rounded-2xl border border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{lead.clientName}</span>
                      <span className="text-xs text-slate-400">• {lead.clientPhone}</span>
                      <span className="text-[10px] bg-purple-950 text-purple-300 px-2 py-0.5 rounded-md border border-purple-800 font-bold">
                        {lead.status}
                      </span>
                    </div>
                    <p className="text-xs text-teal-300 font-medium">Inquiry on: {lead.projectTitle}</p>
                    <p className="text-xs text-slate-400">{lead.message}</p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 block">Investor Budget</span>
                    <span className="text-sm font-bold text-emerald-400">
                      PKR {lead.investmentBudget.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Audit Logs */}
        {activeTab === 'logs' && (
          <div className="bg-slate-800/80 rounded-3xl p-6 border border-slate-700 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-teal-400" />
              <span>Real-Time System Audit & Event Trail</span>
            </h3>

            <div className="space-y-2 max-h-[450px] overflow-y-auto pr-2">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-xs font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-teal-400 font-bold">
                      {log.action}
                    </span>
                    <span className="text-slate-300">{log.details}</span>
                  </div>
                  <div className="text-slate-500 text-[10px] flex-shrink-0">
                    {new Date(log.timestamp).toLocaleTimeString()} • {log.ipAddress}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
