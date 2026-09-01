export type CRMSource = 'Salesforce' | 'HubSpot' | 'Zoho' | 'Microsoft Dynamics';

export type DealStage = 
  | 'New'
  | 'Contacted'
  | 'Qualified'
  | 'Demo Scheduled'
  | 'Proposal Sent'
  | 'Negotiating'
  | 'Closed Won'
  | 'Closed Lost';

export interface Lead {
  id: string;
  name: string;
  company: string;
  title: string;
  email: string;
  phone: string;
  industry: string;
  region: 'North America' | 'EMEA' | 'APAC' | 'LATAM';
  companySize: '1-50' | '51-200' | '201-1000' | '1000-5000' | '5000+';
  annualRevenue: number; // in USD
  crmSource: CRMSource;
  externalCrmId: string;
  score: number; // 0 - 100
  stage: DealStage;
  dealValue: number; // in USD
  conversionProbability: number; // 0 - 100%
  engagementScore: number; // 0 - 100
  lastActivity: string;
  assignedOwner: string;
  tags: string[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface CRMStatus {
  source: CRMSource;
  status: 'Connected' | 'Syncing' | 'Paused' | 'Error';
  lastSyncTimestamp: string;
  totalRecordsSynced: number;
  syncLatencyMs: number;
  syncRateMinutes: number;
  activeWebhook: boolean;
}

export interface ScoringWeights {
  firmographicWeight: number; // 0 - 100
  budgetRevenueWeight: number; // 0 - 100
  decisionMakerTitleWeight: number; // 0 - 100
  digitalIntentWeight: number; // 0 - 100
  activityRecencyWeight: number; // 0 - 100
}

export interface ForecastMetric {
  month: string;
  expectedRevenue: number;
  bestCaseRevenue: number;
  commitRevenue: number;
  actualRevenue: number;
  targetQuota: number;
  winRate: number;
}

export interface MarketInsight {
  id: string;
  title: string;
  category: 'GTM Strategy' | 'Competitor Threat' | 'Expansion Signal' | 'Solution Playbook';
  impact: 'Critical' | 'High' | 'Medium';
  summary: string;
  actionableSteps: string[];
  targetIndustries: string[];
  opportunityValue: string;
}

export interface ActivityLog {
  id: string;
  leadId: string;
  companyName: string;
  action: string;
  timestamp: string;
  source: CRMSource;
  details: string;
  status: 'Success' | 'Warning' | 'Info';
}

export interface FilterOptions {
  crmSources: CRMSource[];
  stages: DealStage[];
  minScore: number;
  searchQuery: string;
  industry: string;
  region: string;
}
