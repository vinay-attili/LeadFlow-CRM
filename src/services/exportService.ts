import type { Lead, ForecastMetric } from '../types/crm';

export function exportLeadsToCSV(leads: Lead[]) {
  const headers = [
    'Lead ID',
    'Full Name',
    'Company',
    'Title',
    'Email',
    'Phone',
    'Industry',
    'Region',
    'Company Size',
    'Annual Revenue (USD)',
    'CRM Source',
    'External CRM ID',
    'Lead Score',
    'Stage',
    'Deal Value (USD)',
    'Conversion Prob (%)',
    'Engagement Score',
    'Assigned Owner',
    'Last Activity',
    'Created At'
  ];

  const rows = leads.map(l => [
    `"${l.id}"`,
    `"${l.name.replace(/"/g, '""')}"`,
    `"${l.company.replace(/"/g, '""')}"`,
    `"${l.title.replace(/"/g, '""')}"`,
    `"${l.email}"`,
    `"${l.phone}"`,
    `"${l.industry}"`,
    `"${l.region}"`,
    `"${l.companySize}"`,
    l.annualRevenue,
    `"${l.crmSource}"`,
    `"${l.externalCrmId}"`,
    l.score,
    `"${l.stage}"`,
    l.dealValue,
    l.conversionProbability,
    l.engagementScore,
    `"${l.assignedOwner}"`,
    `"${l.lastActivity}"`,
    `"${l.createdAt}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  downloadFile(csvContent, `LeadFlow_CRM_Dataset_${new Date().toISOString().slice(0,10)}.csv`, 'text/csv');
}

export function exportForecastToCSV(forecast: ForecastMetric[]) {
  const headers = ['Month', 'Expected Revenue', 'Best Case Revenue', 'Commit Revenue', 'Actual Revenue', 'Target Quota', 'Win Rate (%)'];
  const rows = forecast.map(f => [
    `"${f.month}"`,
    f.expectedRevenue,
    f.bestCaseRevenue,
    f.commitRevenue,
    f.actualRevenue,
    f.targetQuota,
    f.winRate
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  downloadFile(csvContent, `LeadFlow_PowerBI_Revenue_Forecast_${new Date().toISOString().slice(0,10)}.csv`, 'text/csv');
}

export function exportDatasetToJSON(leads: Lead[], forecast: ForecastMetric[]) {
  const data = {
    metadata: {
      platform: 'LeadFlow CRM Unified Platform',
      version: '2.4.0',
      exportedAt: new Date().toISOString(),
      recordCount: leads.length,
      integratedCRMs: ['Salesforce', 'HubSpot', 'Zoho', 'Microsoft Dynamics']
    },
    pipelineLeads: leads,
    revenueForecast: forecast
  };

  const jsonString = JSON.stringify(data, null, 2);
  downloadFile(jsonString, `LeadFlow_PowerBI_Unified_Dataset_${new Date().toISOString().slice(0,10)}.json`, 'application/json');
}

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
