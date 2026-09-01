import type { Lead, CRMStatus, MarketInsight, ActivityLog, ForecastMetric, ScoringWeights } from '../types/crm';

export const initialCRMStatuses: CRMStatus[] = [
  {
    source: 'Salesforce',
    status: 'Connected',
    lastSyncTimestamp: new Date().toISOString(),
    totalRecordsSynced: 14250,
    syncLatencyMs: 140,
    syncRateMinutes: 5,
    activeWebhook: true
  },
  {
    source: 'HubSpot',
    status: 'Connected',
    lastSyncTimestamp: new Date(Date.now() - 3 * 60000).toISOString(),
    totalRecordsSynced: 9820,
    syncLatencyMs: 95,
    syncRateMinutes: 5,
    activeWebhook: true
  },
  {
    source: 'Zoho',
    status: 'Connected',
    lastSyncTimestamp: new Date(Date.now() - 10 * 60000).toISOString(),
    totalRecordsSynced: 6410,
    syncLatencyMs: 210,
    syncRateMinutes: 10,
    activeWebhook: true
  },
  {
    source: 'Microsoft Dynamics',
    status: 'Connected',
    lastSyncTimestamp: new Date(Date.now() - 2 * 60000).toISOString(),
    totalRecordsSynced: 11300,
    syncLatencyMs: 110,
    syncRateMinutes: 5,
    activeWebhook: true
  }
];

export const defaultScoringWeights: ScoringWeights = {
  firmographicWeight: 25,
  budgetRevenueWeight: 25,
  decisionMakerTitleWeight: 20,
  digitalIntentWeight: 15,
  activityRecencyWeight: 15
};

export const initialLeads: Lead[] = [
  {
    id: 'lead-001',
    name: 'Alexandra Vance',
    company: 'Apex Cloud Solutions',
    title: 'VP of Technology & Infrastructure',
    email: 'alexandra.vance@apexcloud.io',
    phone: '+1 (555) 234-8901',
    industry: 'Financial Technology',
    region: 'North America',
    companySize: '1000-5000',
    annualRevenue: 120000000,
    crmSource: 'Salesforce',
    externalCrmId: 'SF-948201',
    score: 94,
    stage: 'Negotiating',
    dealValue: 350000,
    conversionProbability: 85,
    engagementScore: 92,
    lastActivity: '2 hours ago',
    assignedOwner: 'Sarah Jenkins',
    tags: ['Enterprise', 'High Budget', 'Multi-Cloud'],
    notes: 'Requested security compliance report. Contract draft under legal review.',
    createdAt: '2026-08-15T09:30:00Z',
    updatedAt: '2026-09-01T14:20:00Z'
  },
  {
    id: 'lead-002',
    name: 'Marcus Thorne',
    company: 'BioHealth Dynamics',
    title: 'Chief Information Officer',
    email: 'm.thorne@biohealthdynamics.com',
    phone: '+1 (555) 456-1122',
    industry: 'Healthcare & Pharma',
    region: 'North America',
    companySize: '5000+',
    annualRevenue: 450000000,
    crmSource: 'Microsoft Dynamics',
    externalCrmId: 'MSD-88231',
    score: 89,
    stage: 'Proposal Sent',
    dealValue: 520000,
    conversionProbability: 75,
    engagementScore: 88,
    lastActivity: '45 mins ago',
    assignedOwner: 'David Chen',
    tags: ['Enterprise', 'HIPAA Compliance', 'Global Rollout'],
    notes: 'RFP submitted. Presentation scheduled with executive committee.',
    createdAt: '2026-08-10T11:15:00Z',
    updatedAt: '2026-09-01T16:45:00Z'
  },
  {
    id: 'lead-003',
    name: 'Elena Rostova',
    company: 'Fintech Nexus Europe',
    title: 'Head of Digital Transformation',
    email: 'elena.r@fintechnexus.eu',
    phone: '+44 20 7946 0912',
    industry: 'Financial Technology',
    region: 'EMEA',
    companySize: '201-1000',
    annualRevenue: 75000000,
    crmSource: 'HubSpot',
    externalCrmId: 'HS-449102',
    score: 82,
    stage: 'Demo Scheduled',
    dealValue: 180000,
    conversionProbability: 60,
    engagementScore: 85,
    lastActivity: '1 day ago',
    assignedOwner: 'Oliver Vance',
    tags: ['International', 'API Integration', 'Fast Track'],
    notes: 'Interested in real-time lead routing and Power BI connector.',
    createdAt: '2026-08-18T14:00:00Z',
    updatedAt: '2026-08-31T10:15:00Z'
  },
  {
    id: 'lead-004',
    name: 'Rajesh Kulkarni',
    company: 'OmniLogistics APAC',
    title: 'Director of Enterprise Operations',
    email: 'rkulkarni@omnilogistics.asia',
    phone: '+65 6789 4321',
    industry: 'Logistics & Supply Chain',
    region: 'APAC',
    companySize: '1000-5000',
    annualRevenue: 210000000,
    crmSource: 'Zoho',
    externalCrmId: 'ZH-102938',
    score: 78,
    stage: 'Qualified',
    dealValue: 240000,
    conversionProbability: 50,
    engagementScore: 76,
    lastActivity: '3 hours ago',
    assignedOwner: 'Priya Patel',
    tags: ['Cross-Border', 'Supply Chain Analytics'],
    notes: 'Qualified during discovery call. Tech stack review ongoing.',
    createdAt: '2026-08-20T08:45:00Z',
    updatedAt: '2026-09-01T12:00:00Z'
  },
  {
    id: 'lead-005',
    name: 'Catherine Dupont',
    company: 'Luxure Retail Global',
    title: 'Senior Manager, Sales Operations',
    email: 'catherine@luxureretail.fr',
    phone: '+33 1 42 68 55 00',
    industry: 'E-commerce & Retail',
    region: 'EMEA',
    companySize: '5000+',
    annualRevenue: 890000000,
    crmSource: 'Salesforce',
    externalCrmId: 'SF-773410',
    score: 91,
    stage: 'Closed Won',
    dealValue: 480000,
    conversionProbability: 100,
    engagementScore: 96,
    lastActivity: 'Yesterday',
    assignedOwner: 'Sarah Jenkins',
    tags: ['Closed Won', 'Q3 Key Account'],
    notes: 'Signed 3-year enterprise license contract. Kickoff scheduled for next week.',
    createdAt: '2026-07-12T10:00:00Z',
    updatedAt: '2026-08-30T17:30:00Z'
  },
  {
    id: 'lead-006',
    name: 'Hiroshi Tanaka',
    company: 'Quantum Robotics Tech',
    title: 'VP of Global Business Development',
    email: 'tanaka.h@quantumrobotics.jp',
    phone: '+81 3 5555 0143',
    industry: 'Industrial Automation',
    region: 'APAC',
    companySize: '201-1000',
    annualRevenue: 95000000,
    crmSource: 'Microsoft Dynamics',
    externalCrmId: 'MSD-90112',
    score: 86,
    stage: 'Negotiating',
    dealValue: 290000,
    conversionProbability: 80,
    engagementScore: 89,
    lastActivity: '4 hours ago',
    assignedOwner: 'David Chen',
    tags: ['IoT', 'High Growth', 'Custom SLA'],
    notes: 'Final pricing terms being evaluated by APAC regional VP.',
    createdAt: '2026-08-01T07:20:00Z',
    updatedAt: '2026-09-01T11:10:00Z'
  },
  {
    id: 'lead-007',
    name: 'Santiago Morales',
    company: 'Andean Energy Solutions',
    title: 'Chief Executive Officer',
    email: 'smorales@andeanenergy.lat',
    phone: '+57 1 601 2345',
    industry: 'Energy & Utilities',
    region: 'LATAM',
    companySize: '51-200',
    annualRevenue: 35000000,
    crmSource: 'HubSpot',
    externalCrmId: 'HS-582910',
    score: 73,
    stage: 'Contacted',
    dealValue: 110000,
    conversionProbability: 35,
    engagementScore: 70,
    lastActivity: '3 days ago',
    assignedOwner: 'Carlos Rodriguez',
    tags: ['LATAM Expansion', 'Executive Lead'],
    notes: 'Attended product webinar. Downloaded whitepaper on sales forecasting.',
    createdAt: '2026-08-25T15:30:00Z',
    updatedAt: '2026-08-29T18:00:00Z'
  },
  {
    id: 'lead-008',
    name: 'Rachel Sterling',
    company: 'SaaSify Global',
    title: 'Director of Growth Marketing',
    email: 'rachel.s@saasify.com',
    phone: '+1 (555) 987-6543',
    industry: 'Software & SaaS',
    region: 'North America',
    companySize: '201-1000',
    annualRevenue: 62000000,
    crmSource: 'Zoho',
    externalCrmId: 'ZH-448291',
    score: 68,
    stage: 'New',
    dealValue: 95000,
    conversionProbability: 25,
    engagementScore: 65,
    lastActivity: '10 mins ago',
    assignedOwner: 'Priya Patel',
    tags: ['Inbound', 'High Velocity'],
    notes: 'Filled contact form on website requesting custom API demo.',
    createdAt: '2026-09-01T16:20:00Z',
    updatedAt: '2026-09-01T16:20:00Z'
  }
];

export const initialForecastMetrics: ForecastMetric[] = [
  { month: 'May', expectedRevenue: 1850000, bestCaseRevenue: 2200000, commitRevenue: 1600000, actualRevenue: 1780000, targetQuota: 1700000, winRate: 34 },
  { month: 'Jun', expectedRevenue: 2100000, bestCaseRevenue: 2500000, commitRevenue: 1900000, actualRevenue: 2050000, targetQuota: 1950000, winRate: 38 },
  { month: 'Jul', expectedRevenue: 2400000, bestCaseRevenue: 2850000, commitRevenue: 2150000, actualRevenue: 2390000, targetQuota: 2200000, winRate: 41 },
  { month: 'Aug', expectedRevenue: 2750000, bestCaseRevenue: 3200000, commitRevenue: 2450000, actualRevenue: 2720000, targetQuota: 2500000, winRate: 44 },
  { month: 'Sep (Forecast)', expectedRevenue: 3200000, bestCaseRevenue: 3800000, commitRevenue: 2850000, actualRevenue: 1450000, targetQuota: 2900000, winRate: 46 },
  { month: 'Oct (Forecast)', expectedRevenue: 3600000, bestCaseRevenue: 4300000, commitRevenue: 3100000, actualRevenue: 0, targetQuota: 3200000, winRate: 48 }
];

export const initialMarketInsights: MarketInsight[] = [
  {
    id: 'insight-1',
    title: 'Enterprise Multi-CRM Sync Bottlenecks in Financial Tech',
    category: 'GTM Strategy',
    impact: 'Critical',
    summary: 'Fintech prospects are experiencing 4+ hour lead routing delays due to fragmented Salesforce and HubSpot instances. Offering unified real-time lead score sync cuts deal cycles by 24%.',
    actionableSteps: [
      'Pitch unified lead scoring connector during discovery calls.',
      'Demonstrate instant webhook sub-100ms synchronization speed.',
      'Leverage Power BI real-time revenue forecast template.'
    ],
    targetIndustries: ['Financial Technology', 'Insurance', 'Banking'],
    opportunityValue: '$1.4M Pipeline Expansion'
  },
  {
    id: 'insight-2',
    title: 'Surge in APAC Supply Chain Automation Demand',
    category: 'Expansion Signal',
    impact: 'High',
    summary: 'Logistics enterprises across Singapore and Japan are modernizing legacy Dynamics and Zoho CRM setups. Solution selling tailored to cross-border pipeline visibility increases win rates by 32%.',
    actionableSteps: [
      'Deploy regional APAC consultative sales playbooks.',
      'Highlight automated multi-currency revenue forecasting features.',
      'Target Director of Operations personas with customized demo datasets.'
    ],
    targetIndustries: ['Logistics & Supply Chain', 'Manufacturing'],
    opportunityValue: '$980K ARR Target'
  },
  {
    id: 'insight-3',
    title: 'Consultative Selling Framework for Healthcare HIPAA Compliance',
    category: 'Solution Playbook',
    impact: 'High',
    summary: 'Healthcare buyers require strict data governance across CRM data pipelines. Position LeadFlow CRM as encrypted, audit-logged multi-CRM aggregation portal.',
    actionableSteps: [
      'Provide pre-packaged HIPAA compliance collateral.',
      'Include end-to-end telemetry audit logs in proposal packages.'
    ],
    targetIndustries: ['Healthcare & Pharma', 'Biotech'],
    opportunityValue: '$2.1M High-Intent Funnel'
  }
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: 'log-101',
    leadId: 'lead-001',
    companyName: 'Apex Cloud Solutions',
    action: 'Lead Score Recalculated',
    timestamp: '10 mins ago',
    source: 'Salesforce',
    details: 'Score upgraded from 88 -> 94 due to intent signal on Power BI integration.',
    status: 'Success'
  },
  {
    id: 'log-102',
    leadId: 'lead-002',
    companyName: 'BioHealth Dynamics',
    action: 'Webhook Triggered',
    timestamp: '45 mins ago',
    source: 'Microsoft Dynamics',
    details: 'Stage changed to Proposal Sent. Deal value updated to $520,000.',
    status: 'Success'
  },
  {
    id: 'log-103',
    leadId: 'lead-008',
    companyName: 'SaaSify Global',
    action: 'Inbound Webhook Ingested',
    timestamp: '10 mins ago',
    source: 'Zoho',
    details: 'New lead ingested via Zoho API endpoint. Assigned score: 68.',
    status: 'Info'
  },
  {
    id: 'log-104',
    leadId: 'lead-003',
    companyName: 'Fintech Nexus Europe',
    action: 'HubSpot Sync Success',
    timestamp: '1 hour ago',
    source: 'HubSpot',
    details: 'Automated 5-min sync complete. 12 activity logs reconciled.',
    status: 'Success'
  }
];
