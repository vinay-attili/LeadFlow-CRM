import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import type { TabType } from './components/Sidebar';
import { ExecutiveOverview } from './components/ExecutiveOverview';
import { MultiCRMLeadTracker } from './components/MultiCRMLeadTracker';
import { LeadScoringEngine } from './components/LeadScoringEngine';
import { PowerBIAnalyticsHub } from './components/PowerBIAnalyticsHub';
import { MarketIntelligencePortal } from './components/MarketIntelligencePortal';
import { DataExportHub } from './components/DataExportHub';
import {
  initialLeads,
  initialCRMStatuses,
  initialForecastMetrics,
  initialMarketInsights,
  initialActivityLogs,
  defaultScoringWeights
} from './data/mockData';
import { calculateLeadScore } from './services/leadScorer';
import type { Lead, DealStage, ScoringWeights, CRMStatus, ActivityLog } from './types/crm';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [crmStatuses, setCRMStatuses] = useState<CRMStatus[]>(initialCRMStatuses);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(initialActivityLogs);
  const [scoringWeights, setScoringWeights] = useState<ScoringWeights>(defaultScoringWeights);
  const [isLiveStreaming, setIsLiveStreaming] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // ─── Real-time streaming simulation ────────────────────────────────────────
  useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      // Simulate random lead score fluctuation
      setLeads(prev => prev.map(lead => {
        const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const newScore = Math.min(100, Math.max(0, lead.score + delta));
        return { ...lead, score: newScore, updatedAt: new Date().toISOString() };
      }));

      // Simulate CRM sync latency updates
      setCRMStatuses(prev => prev.map(crm => ({
        ...crm,
        syncLatencyMs: Math.max(50, crm.syncLatencyMs + Math.floor(Math.random() * 40) - 20),
        lastSyncTimestamp: new Date().toISOString(),
        totalRecordsSynced: crm.totalRecordsSynced + Math.floor(Math.random() * 5)
      })));

    }, 8000); // Every 8 seconds

    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  // ─── Lead stage update handler ─────────────────────────────────────────────
  const handleUpdateLeadStage = useCallback((leadId: string, stage: DealStage) => {
    setLeads(prev => prev.map(l =>
      l.id === leadId
        ? {
            ...l,
            stage,
            conversionProbability: stage === 'Closed Won' ? 100 : stage === 'Closed Lost' ? 0 : l.conversionProbability,
            updatedAt: new Date().toISOString()
          }
        : l
    ));

    // Add activity log entry
    const lead = leads.find(l => l.id === leadId);
    if (lead) {
      setActivityLogs(prev => [{
        id: `log-${Date.now()}`,
        leadId,
        companyName: lead.company,
        action: `Stage Changed to ${stage}`,
        timestamp: 'Just now',
        source: lead.crmSource,
        details: `Deal stage updated from ${lead.stage} → ${stage}. Pipeline value: $${lead.dealValue.toLocaleString()}.`,
        status: 'Success'
      }, ...prev.slice(0, 19)]);
    }
  }, [leads]);

  // ─── Add new lead handler ──────────────────────────────────────────────────
  const handleAddLead = useCallback((newLeadData: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newLead: Lead = {
      ...newLeadData,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setLeads(prev => [newLead, ...prev]);

    setActivityLogs(prev => [{
      id: `log-${Date.now()}`,
      leadId: newLead.id,
      companyName: newLead.company,
      action: 'New Lead Ingested',
      timestamp: 'Just now',
      source: newLead.crmSource,
      details: `Lead created via ${newLead.crmSource} API. Initial score: ${newLead.score}. Deal value: $${newLead.dealValue.toLocaleString()}.`,
      status: 'Info'
    }, ...prev.slice(0, 19)]);
  }, []);

  // ─── Recalculate all lead scores ───────────────────────────────────────────
  const handleRecalculateScores = useCallback(() => {
    setLeads(prev => prev.map(lead => ({
      ...lead,
      score: calculateLeadScore(lead, scoringWeights),
      updatedAt: new Date().toISOString()
    })));

    setActivityLogs(prev => [{
      id: `log-${Date.now()}`,
      leadId: 'system',
      companyName: 'LeadFlow Scoring Engine',
      action: 'Bulk Score Recalculation Completed',
      timestamp: 'Just now',
      source: 'Salesforce',
      details: `All ${leads.length} leads rescored using updated algorithm weights. Changes propagated to all connected CRMs.`,
      status: 'Success'
    }, ...prev.slice(0, 19)]);
  }, [scoringWeights, leads.length]);

  // ─── Manual CRM sync ──────────────────────────────────────────────────────
  const handleManualSync = useCallback(() => {
    setCRMStatuses(prev => prev.map(crm => ({
      ...crm,
      status: 'Connected',
      lastSyncTimestamp: new Date().toISOString(),
      syncLatencyMs: Math.floor(Math.random() * 100) + 60,
      totalRecordsSynced: crm.totalRecordsSynced + Math.floor(Math.random() * 50) + 10
    })));

    setActivityLogs(prev => [{
      id: `log-${Date.now()}`,
      leadId: 'system',
      companyName: 'Multi-CRM Sync Engine',
      action: 'Manual Full Sync Triggered',
      timestamp: 'Just now',
      source: 'Salesforce',
      details: 'Forced synchronization across Salesforce, HubSpot, Zoho, and Microsoft Dynamics completed successfully.',
      status: 'Success'
    }, ...prev.slice(0, 19)]);
  }, []);

  // ─── Filter leads by global search ─────────────────────────────────────────
  const filteredLeads = searchQuery.trim()
    ? leads.filter(l =>
        l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.externalCrmId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.crmSource.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : leads;

  const unqualifiedCount = leads.filter(l => l.score < 70).length;

  // ─── Render active tab content ─────────────────────────────────────────────
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <ExecutiveOverview
            leads={filteredLeads}
            crmStatuses={crmStatuses}
            activityLogs={activityLogs}
            onNavigateTab={setActiveTab}
          />
        );
      case 'leads':
        return (
          <MultiCRMLeadTracker
            leads={filteredLeads}
            onUpdateLeadStage={handleUpdateLeadStage}
            onAddLead={handleAddLead}
          />
        );
      case 'scoring':
        return (
          <LeadScoringEngine
            weights={scoringWeights}
            onUpdateWeights={setScoringWeights}
            leads={filteredLeads}
            onRecalculateAllScores={handleRecalculateScores}
          />
        );
      case 'analytics':
        return (
          <PowerBIAnalyticsHub
            forecastMetrics={initialForecastMetrics}
            leads={filteredLeads}
          />
        );
      case 'intelligence':
        return (
          <MarketIntelligencePortal insights={initialMarketInsights} />
        );
      case 'exports':
        return (
          <DataExportHub
            leads={filteredLeads}
            forecastMetrics={initialForecastMetrics}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] flex flex-col">
      <Navbar
        crmStatuses={crmStatuses}
        isLiveStreaming={isLiveStreaming}
        onToggleLiveStream={() => setIsLiveStreaming(prev => !prev)}
        onManualSync={handleManualSync}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="flex flex-1 flex-col lg:flex-row overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          totalLeadsCount={leads.length}
          unqualifiedCount={unqualifiedCount}
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
