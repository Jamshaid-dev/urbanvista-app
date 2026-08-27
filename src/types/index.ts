export type UserRole = 'super_admin' | 'agent' | 'client' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  phoneNumber?: string;
  createdAt: string;
  lastLoginTime: string;
  ipAddress: string;
  accountStatus: 'ACTIVE' | 'PENDING' | 'FROZEN';
  agencyName?: string;
  licenseNumber?: string;
  verifiedStatus?: boolean;
  city?: string;
  investmentBudget?: number;
  specialization?: string;
}

export interface PaymentMilestone {
  id: string;
  milestoneName: string;
  percentageDue: number;
  milestoneOrder: number;
  estimatedDueDate: string;
  description?: string;
}

export type PropertyType = 'OFF_PLAN' | 'COMPLETED' | 'COMMERCIAL' | 'RESIDENTIAL' | 'PENTHOUSE';
export type ListingStatus = 'PUBLISHED' | 'DRAFT' | 'SOLD_OUT' | 'ARCHIVED';

export interface ProjectListing {
  id: string;
  agentId: string;
  agentName: string;
  agentAgency: string;
  agentAvatar: string;
  agentPhone: string;
  title: string;
  slug: string;
  description: string;
  basePricePKR: number;
  basePriceUSD: number;
  city: 'Islamabad' | 'Lahore' | 'Karachi' | 'Rawalpindi' | 'Multan';
  specificLocation: string;
  propertyType: PropertyType;
  expectedCompletionDate: string;
  estimatedRentalYield: number; // e.g. 12.5%
  capitalAppreciationEst: number; // e.g. 9.5%
  mediaGallery: string[];
  mainImage: string;
  model3DType: 'tower' | 'penthouse' | 'villa' | 'waterfront' | 'commercial';
  status: ListingStatus;
  isFeatured: boolean;
  paymentPlanType: string; // e.g. "20/80 Milestone Plan", "15/85 Construction Plan", "10/90 Launch Plan"
  paymentMilestones: PaymentMilestone[];
  bedrooms?: number;
  bathrooms?: number;
  areaSqFt?: number;
  developerName: string;
  features: string[];
  createdAt: string;
}

export interface AgentProfile {
  id: string;
  userId: string;
  name: string;
  agencyName: string;
  licenseNumber: string;
  city: string;
  bio: string;
  profileImageUrl: string;
  verifiedStatus: boolean;
  phoneNumber: string;
  email: string;
  experienceYears: number;
  activeListingsCount: number;
  closedDealsCount: number;
  rating: number;
  reviewCount: number;
  specialization: string;
}

export type LeadStatus = 'NEW' | 'CONTACTED' | 'IN_PROGRESS' | 'CLOSED';

export interface LeadInboxItem {
  id: string;
  agentId: string;
  projectId: string;
  projectTitle: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  investmentBudget: number;
  budgetCurrency: 'PKR' | 'USD';
  message: string;
  preferredContactMethod: 'whatsapp' | 'phone' | 'email';
  status: LeadStatus;
  createdAt: string;
  notes?: string;
}

export interface SystemAuditLog {
  id: string;
  timestamp: string;
  action: string;
  category: 'AUTH' | 'PROJECT' | 'LEAD' | 'AGENT_VERIFICATION' | 'SYSTEM';
  actorName: string;
  actorRole: string;
  details: string;
  ipAddress: string;
}

export interface ROISimulationInput {
  basePricePKR: number;
  downPaymentPercent: number;
  paymentDurationYears: number; // 3, 5, 10
  expectedRentalYieldPercent: number;
  annualAppreciationPercent: number;
  annualMaintenanceTaxPercent: number;
  financingType: 'milestone' | 'cash' | 'mortgage';
}

export interface YearForecast {
  year: number;
  propertyValue: number;
  rentalIncomeGross: number;
  maintenanceTaxCost: number;
  netRentalIncome: number;
  cumulativeRentalIncome: number;
  capitalAppreciationTotal: number;
  totalNetReturn: number;
  totalROIROIPercent: number;
  remainingEquity: number;
}

export interface ROISimulationResult {
  initialInvestment: number;
  totalPaidOverPeriod: number;
  propertyValueAtEnd: number;
  totalCumulativeRental: number;
  totalCapitalAppreciation: number;
  netGainPKR: number;
  totalROIROIPercent: number;
  annualizedROIPercent: number;
  monthlyAverageRental: number;
  yearlyBreakdown: YearForecast[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  suggestions?: string[];
  suggestedProjects?: string[];
}
