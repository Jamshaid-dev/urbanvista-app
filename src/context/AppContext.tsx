'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User,
  UserRole,
  ProjectListing,
  AgentProfile,
  LeadInboxItem,
  SystemAuditLog
} from '@/types';
import {
  INITIAL_USERS,
  INITIAL_AGENTS,
  INITIAL_PROJECTS,
  INITIAL_LEADS,
  INITIAL_AUDIT_LOGS
} from '@/data/initialData';

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface AppContextType {
  // Auth & Roles
  currentUser: User | null;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  loginAs: (role: UserRole, customUser?: Partial<User>) => void;
  registerUser: (userData: Omit<User, 'id' | 'createdAt' | 'lastLoginTime' | 'ipAddress' | 'accountStatus'> & { password?: string }) => User;
  logout: () => void;

  // Real-Time User Directory for Super Admin
  users: User[];
  updateUserStatus: (userId: string, status: User['accountStatus']) => void;
  deleteUser: (userId: string) => void;

  // Currency
  currency: 'PKR' | 'USD';
  setCurrency: (c: 'PKR' | 'USD') => void;
  formatPrice: (pkrAmount: number) => string;
  convertPKRToUSD: (pkrAmount: number) => number;

  // Projects CRUD
  projects: ProjectListing[];
  addProject: (project: Omit<ProjectListing, 'id' | 'createdAt'>) => ProjectListing;
  updateProject: (id: string, updates: Partial<ProjectListing>) => void;
  deleteProject: (id: string) => void;
  getProjectById: (id: string) => ProjectListing | undefined;
  getProjectsByCity: (city: string) => ProjectListing[];
  getProjectsByAgent: (agentId: string) => ProjectListing[];

  // Agent Management
  agents: AgentProfile[];
  verifyAgent: (agentId: string, verified: boolean) => void;
  updateAgentProfile: (agentId: string, updates: Partial<AgentProfile>) => void;
  getAgentById: (id: string) => AgentProfile | undefined;

  // Client Bookmarks
  bookmarkedProjectIds: string[];
  toggleBookmark: (projectId: string) => void;
  isBookmarked: (projectId: string) => boolean;

  // Lead Inbox
  leads: LeadInboxItem[];
  submitLead: (leadData: Omit<LeadInboxItem, 'id' | 'createdAt' | 'status'>) => LeadInboxItem;
  updateLeadStatus: (leadId: string, status: LeadInboxItem['status'], notes?: string) => void;
  getLeadsByAgent: (agentId: string) => LeadInboxItem[];

  // System Logs
  auditLogs: SystemAuditLog[];
  addAuditLog: (action: string, category: SystemAuditLog['category'], details: string) => void;
  resetAllDataToDefault: () => void;

  // Gemini AI Key
  geminiApiKey: string;
  setGeminiApiKey: (key: string) => void;
  isGeminiKeyConfigured: boolean;

  // Modals & UI Viewers
  activeModal: 'auth' | 'project-detail' | '3d-inspector' | 'gemini-key' | 'roi-report' | 'contact-agent' | null;
  openModal: (modal: 'auth' | 'project-detail' | '3d-inspector' | 'gemini-key' | 'roi-report' | 'contact-agent', payload?: any) => void;
  closeModal: () => void;
  modalPayload: any;

  // Active View Tab
  activeTab: 'home' | 'projects' | 'agents' | 'roi' | 'admin-dashboard' | 'agent-dashboard' | 'client-dashboard';
  setActiveTab: (tab: 'home' | 'projects' | 'agents' | 'roi' | 'admin-dashboard' | 'agent-dashboard' | 'client-dashboard') => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const USD_RATE = 278.5; // 1 USD = 278.5 PKR

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // State initialization with localStorage persistence
  const [currentRole, setCurrentRoleState] = useState<UserRole>('guest');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currency, setCurrencyState] = useState<'PKR' | 'USD'>('PKR');
  
  const [projects, setProjects] = useState<ProjectListing[]>(INITIAL_PROJECTS);
  const [agents, setAgents] = useState<AgentProfile[]>(INITIAL_AGENTS);
  const [leads, setLeads] = useState<LeadInboxItem[]>(INITIAL_LEADS);
  const [auditLogs, setAuditLogs] = useState<SystemAuditLog[]>(INITIAL_AUDIT_LOGS);
  const [bookmarkedProjectIds, setBookmarkedProjectIds] = useState<string[]>(['proj-1', 'proj-2']);
  
  const [geminiApiKey, setGeminiApiKeyState] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'home' | 'projects' | 'agents' | 'roi' | 'admin-dashboard' | 'agent-dashboard' | 'client-dashboard'>('home');
  const [activeModal, setActiveModal] = useState<AppContextType['activeModal']>(null);
  const [modalPayload, setModalPayload] = useState<any>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load from localStorage on mount & auto-sync real image assets
  useEffect(() => {
    try {
      const savedUsers = localStorage.getItem('urbanvista_users');
      if (savedUsers) setUsers(JSON.parse(savedUsers));

      const savedProjects = localStorage.getItem('urbanvista_projects');
      if (savedProjects) {
        const parsed = JSON.parse(savedProjects);
        // Ensure all project records and images map to the latest data and replace any old Gwadar cache with Multan
        const refreshed = parsed.map((p: any) => {
          if (p.id === 'proj-6' || p.city === 'Gwadar' || p.title?.includes('Gwadar')) {
            return INITIAL_PROJECTS[5]; // Always enforce Multan Royal Palm Residences
          }
          const defaultMatch = INITIAL_PROJECTS.find((ip) => ip.id === p.id);
          if (defaultMatch) {
            return {
              ...defaultMatch,
              ...p,
              title: defaultMatch.title,
              city: defaultMatch.city,
              specificLocation: defaultMatch.specificLocation,
              developerName: defaultMatch.developerName,
              description: defaultMatch.description,
              paymentPlanType: defaultMatch.paymentPlanType,
              mainImage: defaultMatch.mainImage,
              mediaGallery: defaultMatch.mediaGallery
            };
          }
          return p;
        });
        setProjects(refreshed);
        try {
          localStorage.setItem('urbanvista_projects', JSON.stringify(refreshed));
        } catch (e) {}
      } else {
        setProjects(INITIAL_PROJECTS);
      }

      const savedAgents = localStorage.getItem('urbanvista_agents');
      if (savedAgents) setAgents(JSON.parse(savedAgents));

      const savedLeads = localStorage.getItem('urbanvista_leads');
      if (savedLeads) setLeads(JSON.parse(savedLeads));

      const savedLogs = localStorage.getItem('urbanvista_audit_logs');
      if (savedLogs) setAuditLogs(JSON.parse(savedLogs));

      const savedBookmarks = localStorage.getItem('urbanvista_bookmarks');
      if (savedBookmarks) setBookmarkedProjectIds(JSON.parse(savedBookmarks));

      const savedRole = localStorage.getItem('urbanvista_role') as UserRole;
      if (savedRole) {
        setCurrentRoleState(savedRole);
        updateUserForRole(savedRole);
      }

      const savedKey = localStorage.getItem('urbanvista_gemini_key') || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
      if (savedKey) setGeminiApiKeyState(savedKey);
    } catch (e) {
      console.warn('Storage sync initialized with defaults');
    }
  }, []);

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('urbanvista_users', JSON.stringify(users));
    } catch (e) {}
  }, [users]);

  useEffect(() => {
    try {
      localStorage.setItem('urbanvista_projects', JSON.stringify(projects));
    } catch (e) {}
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem('urbanvista_agents', JSON.stringify(agents));
    } catch (e) {}
  }, [agents]);

  useEffect(() => {
    try {
      localStorage.setItem('urbanvista_leads', JSON.stringify(leads));
    } catch (e) {}
  }, [leads]);

  useEffect(() => {
    try {
      localStorage.setItem('urbanvista_audit_logs', JSON.stringify(auditLogs));
    } catch (e) {}
  }, [auditLogs]);

  useEffect(() => {
    try {
      localStorage.setItem('urbanvista_bookmarks', JSON.stringify(bookmarkedProjectIds));
    } catch (e) {}
  }, [bookmarkedProjectIds]);

  const setCurrency = (c: 'PKR' | 'USD') => {
    setCurrencyState(c);
  };

  const convertPKRToUSD = (pkrAmount: number) => {
    return Math.round(pkrAmount / USD_RATE);
  };

  const formatPrice = (pkrAmount: number) => {
    if (currency === 'USD') {
      const usd = convertPKRToUSD(pkrAmount);
      return `$${usd.toLocaleString('en-US')}`;
    }
    // Format in PKR Crores / Millions
    if (pkrAmount >= 10000000) {
      const crores = (pkrAmount / 10000000).toFixed(2);
      return `PKR ${crores} Crore`;
    }
    if (pkrAmount >= 100000) {
      const lacs = (pkrAmount / 100000).toFixed(2);
      return `PKR ${lacs} Lac`;
    }
    return `PKR ${pkrAmount.toLocaleString('en-US')}`;
  };

  const showToast = (title: string, message: string, type: ToastMessage['type'] = 'success') => {
    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addAuditLog = (action: string, category: SystemAuditLog['category'], details: string) => {
    const newLog: SystemAuditLog = {
      id: 'log-' + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString(),
      action,
      category,
      actorName: currentUser ? currentUser.name : 'Guest User',
      actorRole: currentRole,
      details,
      ipAddress: '182.180.14.88'
    };
    setAuditLogs((prev) => [newLog, ...prev.slice(0, 49)]);
  };

  const updateUserForRole = (role: UserRole) => {
    if (role === 'super_admin') {
      setCurrentUser({
        id: 'user-admin-1',
        name: 'Barrister Daniyal Khan (Owner)',
        email: 'owner@urbanvista.pk',
        role: 'super_admin',
        createdAt: '2026-01-01',
        lastLoginTime: new Date().toISOString(),
        ipAddress: '182.180.12.94',
        accountStatus: 'ACTIVE',
        phoneNumber: '+92 300 0000001',
        city: 'Islamabad'
      });
    } else if (role === 'agent') {
      setCurrentUser({
        id: 'user-agent-1',
        name: 'Malik Hamza Khan',
        email: 'hamza.khan@apexcapital.pk',
        role: 'agent',
        createdAt: '2026-02-10',
        lastLoginTime: new Date().toISOString(),
        ipAddress: '39.40.118.204',
        accountStatus: 'ACTIVE',
        agencyName: 'Apex Capital Estates & Advisory',
        licenseNumber: 'ISB-REA-77291',
        verifiedStatus: true,
        phoneNumber: '+92 300 8594210',
        city: 'Islamabad',
        specialization: 'Luxury Penthouses & Capital Appreciation'
      });
    } else if (role === 'client') {
      setCurrentUser({
        id: 'user-client-1',
        name: 'Syed Hamza Ali (Investor)',
        email: 'hamza.investor@gmail.com',
        role: 'client',
        createdAt: '2026-04-12',
        lastLoginTime: new Date().toISOString(),
        ipAddress: '182.180.14.88',
        accountStatus: 'ACTIVE',
        phoneNumber: '+92 321 9988776',
        investmentBudget: 75000000,
        city: 'Lahore'
      });
    } else {
      setCurrentUser(null);
    }
  };

  const setCurrentRole = (role: UserRole) => {
    setCurrentRoleState(role);
    localStorage.setItem('urbanvista_role', role);
    updateUserForRole(role);
    
    if (role === 'super_admin') {
      showToast('Super Admin Mode', 'Logged into Owner Platform Control System (Full CRUD & User Governance)', 'info');
      setActiveTab('admin-dashboard');
    } else if (role === 'agent') {
      showToast('Agent Portal Active', 'Logged into Agency Control Center & Lead Inbox', 'success');
      setActiveTab('agent-dashboard');
    } else if (role === 'client') {
      showToast('Client Investor Portal', 'Logged in to private investor portfolio & ROI tracker', 'info');
      setActiveTab('client-dashboard');
    } else {
      showToast('Logged Out', 'Viewing UrbanVista public marketplace', 'info');
      setActiveTab('home');
    }
  };

  // Dedicated User Registration for Agents & Investors
  const registerUser = (userData: Omit<User, 'id' | 'createdAt' | 'lastLoginTime' | 'ipAddress' | 'accountStatus'> & { password?: string }): User => {
    const newId = 'usr-' + (users.length + 1) + '-' + Math.random().toString(36).substring(2, 6);
    const now = new Date().toISOString();
    
    const newUser: User = {
      ...userData,
      id: newId,
      createdAt: now,
      lastLoginTime: now,
      ipAddress: '119.160.119.5',
      accountStatus: userData.role === 'agent' ? 'PENDING' : 'ACTIVE',
      avatarUrl: userData.avatarUrl || (userData.role === 'agent' ? '/images/agents/agent-1.jpg' : undefined)
    };

    // If agent, create corresponding agent profile
    if (userData.role === 'agent') {
      const newAgentProf: AgentProfile = {
        id: 'agent-' + (agents.length + 1),
        userId: newId,
        name: userData.name,
        agencyName: userData.agencyName || 'Independent Prime Advisory',
        licenseNumber: userData.licenseNumber || `PAK-REA-${Math.floor(10000 + Math.random() * 90000)}`,
        city: userData.city || 'Islamabad',
        bio: 'Accredited real estate professional specializing in off-plan high-yield developments and 20/80 milestone plans.',
        profileImageUrl: '/images/agents/agent-1.jpg',
        verifiedStatus: false, // Requires Super Admin approval
        phoneNumber: userData.phoneNumber || '+92 300 0000000',
        email: userData.email,
        experienceYears: 5,
        activeListingsCount: 1,
        closedDealsCount: 12,
        rating: 5.0,
        reviewCount: 4,
        specialization: userData.specialization || 'Off-Plan 20/80 Investment'
      };
      setAgents((prev) => [newAgentProf, ...prev]);
    }

    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    setCurrentRoleState(newUser.role);
    localStorage.setItem('urbanvista_role', newUser.role);

    addAuditLog(
      'USER_REGISTRATION',
      'AUTH',
      `New ${newUser.role.toUpperCase()} registered: "${newUser.name}" (${newUser.email}) from ${newUser.city || 'Pakistan'}`
    );

    showToast(
      'Account Created Successfully!',
      newUser.role === 'agent'
        ? `Welcome ${newUser.name}! Your agency profile is submitted for Super Admin verification.`
        : `Welcome ${newUser.name}! Your private investor portal is now active.`,
      'success'
    );

    if (newUser.role === 'agent') {
      setActiveTab('agent-dashboard');
    } else {
      setActiveTab('client-dashboard');
    }

    return newUser;
  };

  const loginAs = (role: UserRole, customUser?: Partial<User>) => {
    setCurrentRole(role);
    if (customUser) {
      const existing = users.find((u) => u.email === customUser.email);
      if (existing) {
        setCurrentUser({ ...existing, lastLoginTime: new Date().toISOString() });
        setUsers((prev) =>
          prev.map((u) => (u.id === existing.id ? { ...u, lastLoginTime: new Date().toISOString() } : u))
        );
      } else if (currentUser) {
        const mergedUser = { ...currentUser, ...customUser };
        setCurrentUser(mergedUser);
        setUsers((prev) => [mergedUser, ...prev.filter((u) => u.id !== mergedUser.id)]);
      }
    }
    addAuditLog('USER_AUTHENTICATION', 'AUTH', `User logged in as ${role.toUpperCase()}`);
  };

  const updateUserStatus = (userId: string, status: User['accountStatus']) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, accountStatus: status } : u))
    );
    const target = users.find((u) => u.id === userId);
    addAuditLog('USER_STATUS_CHANGE', 'AUTH', `Super Admin updated account status of ${target?.name || userId} to ${status}`);
    showToast('User Status Updated', `Account status set to ${status}.`, 'info');
  };

  const deleteUser = (userId: string) => {
    const target = users.find((u) => u.id === userId);
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    addAuditLog('USER_DELETED', 'AUTH', `Super Admin purged user record: ${target?.name || userId}`);
    showToast('User Removed', `User ${target?.name} deleted from database.`, 'warning');
  };

  const logout = () => {
    setCurrentRole('guest');
    addAuditLog('USER_LOGOUT', 'AUTH', 'User signed out to public marketplace view');
  };

  // Projects CRUD
  const addProject = (projectData: Omit<ProjectListing, 'id' | 'createdAt'>): ProjectListing => {
    const newId = 'proj-' + (projects.length + 1) + '-' + Math.random().toString(36).substring(2, 6);
    const newProject: ProjectListing = {
      ...projectData,
      id: newId,
      createdAt: new Date().toISOString()
    };

    setProjects((prev) => [newProject, ...prev]);
    addAuditLog('PROJECT_CREATED', 'PROJECT', `Created new listing "${newProject.title}" in ${newProject.city} (${formatPrice(newProject.basePricePKR)})`);
    showToast('Listing Published', `"${newProject.title}" is now live on the public portal.`, 'success');
    return newProject;
  };

  const updateProject = (id: string, updates: Partial<ProjectListing>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    const target = projects.find((p) => p.id === id);
    addAuditLog('PROJECT_UPDATED', 'PROJECT', `Updated project "${target?.title || id}" parameters.`);
    showToast('Listing Updated', 'All payment plan milestones and pricing saved in real-time.', 'success');
  };

  const deleteProject = (id: string) => {
    const target = projects.find((p) => p.id === id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    addAuditLog('PROJECT_DELETED', 'PROJECT', `Archived/Removed listing "${target?.title || id}".`);
    showToast('Listing Removed', 'Project has been deleted from public listings.', 'warning');
  };

  const getProjectById = (id: string) => projects.find((p) => p.id === id);
  const getProjectsByCity = (city: string) => projects.filter((p) => p.city.toLowerCase() === city.toLowerCase());
  const getProjectsByAgent = (agentId: string) => projects.filter((p) => p.agentId === agentId);

  // Agent Management
  const verifyAgent = (agentId: string, verified: boolean) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, verifiedStatus: verified } : a))
    );
    const agent = agents.find((a) => a.id === agentId);
    addAuditLog('AGENT_VERIFICATION', 'AGENT_VERIFICATION', `${verified ? 'Approved & Verified' : 'Revoked verification for'} agent ${agent?.name} (${agent?.agencyName})`);
    showToast(
      verified ? 'Agent Verified' : 'Verification Revoked',
      `${agent?.name} license status updated.`,
      verified ? 'success' : 'warning'
    );
  };

  const updateAgentProfile = (agentId: string, updates: Partial<AgentProfile>) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, ...updates } : a))
    );
    showToast('Profile Saved', 'Agent credentials and agency branding updated.', 'success');
  };

  const getAgentById = (id: string) => agents.find((a) => a.id === id);

  // Bookmarks
  const toggleBookmark = (projectId: string) => {
    setBookmarkedProjectIds((prev) => {
      const exists = prev.includes(projectId);
      const updated = exists ? prev.filter((id) => id !== projectId) : [...prev, projectId];
      const project = projects.find((p) => p.id === projectId);
      if (exists) {
        showToast('Removed from Watchlist', `Removed "${project?.title}" from your saved portfolio.`, 'info');
      } else {
        showToast('Saved to Portfolio', `Added "${project?.title}" to your comparison list.`, 'success');
      }
      return updated;
    });
  };

  const isBookmarked = (projectId: string) => bookmarkedProjectIds.includes(projectId);

  // Leads
  const submitLead = (leadData: Omit<LeadInboxItem, 'id' | 'createdAt' | 'status'>): LeadInboxItem => {
    const newLead: LeadInboxItem = {
      ...leadData,
      id: 'lead-' + (leads.length + 1) + '-' + Math.random().toString(36).substring(2, 6),
      status: 'NEW',
      createdAt: new Date().toISOString()
    };
    setLeads((prev) => [newLead, ...prev]);
    addAuditLog('LEAD_SUBMISSION', 'LEAD', `New inquiry from ${leadData.clientName} for "${leadData.projectTitle}" (Budget: PKR ${leadData.investmentBudget.toLocaleString()})`);
    showToast('Inquiry Transmitted', `Your direct request has been dispatched to the verified listing agent.`, 'success');
    return newLead;
  };

  const updateLeadStatus = (leadId: string, status: LeadInboxItem['status'], notes?: string) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              status,
              ...(notes ? { notes } : {})
            }
          : l
      )
    );
    addAuditLog('LEAD_STATUS_UPDATE', 'LEAD', `Lead #${leadId.slice(0, 8)} status marked as ${status}`);
    showToast('Lead Status Updated', `Inquiry status changed to ${status}.`, 'info');
  };

  const getLeadsByAgent = (agentId: string) => leads.filter((l) => l.agentId === agentId);

  // Gemini API Key config
  const setGeminiApiKey = (key: string) => {
    setGeminiApiKeyState(key);
    try {
      localStorage.setItem('urbanvista_gemini_key', key);
    } catch (e) {}
    showToast('Gemini API Configured', 'Google Gemini AI engine connected successfully for real-time intelligence.', 'success');
  };

  const isGeminiKeyConfigured = Boolean(geminiApiKey && geminiApiKey.trim().length > 10);

  // Modals
  const openModal = (modal: AppContextType['activeModal'], payload: any = null) => {
    setActiveModal(modal);
    setModalPayload(payload);
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalPayload(null);
  };

  // Reset to default
  const resetAllDataToDefault = () => {
    setUsers(INITIAL_USERS);
    setProjects(INITIAL_PROJECTS);
    setAgents(INITIAL_AGENTS);
    setLeads(INITIAL_LEADS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setBookmarkedProjectIds(['proj-1', 'proj-2']);
    try {
      localStorage.removeItem('urbanvista_users');
      localStorage.removeItem('urbanvista_projects');
      localStorage.removeItem('urbanvista_agents');
      localStorage.removeItem('urbanvista_leads');
      localStorage.removeItem('urbanvista_audit_logs');
      localStorage.removeItem('urbanvista_bookmarks');
    } catch (e) {}
    showToast('Data Reset', 'All registered users, projects, leads, and agent records restored to pristine enterprise defaults.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        setCurrentRole,
        loginAs,
        registerUser,
        logout,
        users,
        updateUserStatus,
        deleteUser,
        currency,
        setCurrency,
        formatPrice,
        convertPKRToUSD,
        projects,
        addProject,
        updateProject,
        deleteProject,
        getProjectById,
        getProjectsByCity,
        getProjectsByAgent,
        agents,
        verifyAgent,
        updateAgentProfile,
        getAgentById,
        bookmarkedProjectIds,
        toggleBookmark,
        isBookmarked,
        leads,
        submitLead,
        updateLeadStatus,
        getLeadsByAgent,
        auditLogs,
        addAuditLog,
        resetAllDataToDefault,
        geminiApiKey,
        setGeminiApiKey,
        isGeminiKeyConfigured,
        activeModal,
        openModal,
        closeModal,
        modalPayload,
        activeTab,
        setActiveTab,
        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
