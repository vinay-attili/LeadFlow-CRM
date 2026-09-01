import React, { useState } from 'react';
import { 
  Plus, 
  X, 
  Building2,
  Phone,
  Mail,
  UserCheck,
  Zap
} from 'lucide-react';
import type { Lead, CRMSource, DealStage } from '../types/crm';

interface MultiCRMLeadTrackerProps {
  leads: Lead[];
  onUpdateLeadStage: (leadId: string, stage: DealStage) => void;
  onAddLead: (newLead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

const crmBadges: Record<CRMSource, string> = {
  Salesforce: 'bg-sky-950/80 text-sky-400 border-sky-800/60',
  HubSpot: 'bg-amber-950/80 text-amber-400 border-amber-800/60',
  Zoho: 'bg-emerald-950/80 text-emerald-400 border-emerald-800/60',
  'Microsoft Dynamics': 'bg-indigo-950/80 text-indigo-400 border-indigo-800/60'
};

const stageColors: Record<DealStage, string> = {
  New: 'bg-blue-950 text-blue-400 border-blue-800',
  Contacted: 'bg-slate-800 text-slate-300 border-slate-700',
  Qualified: 'bg-indigo-950 text-indigo-300 border-indigo-800',
  'Demo Scheduled': 'bg-purple-950 text-purple-300 border-purple-800',
  'Proposal Sent': 'bg-amber-950 text-amber-300 border-amber-800',
  Negotiating: 'bg-orange-950 text-orange-300 border-orange-800',
  'Closed Won': 'bg-emerald-950 text-emerald-300 border-emerald-800 font-bold',
  'Closed Lost': 'bg-rose-950 text-rose-300 border-rose-800'
};

export const MultiCRMLeadTracker: React.FC<MultiCRMLeadTrackerProps> = ({
  leads,
  onUpdateLeadStage,
  onAddLead
}) => {
  const [selectedCRM, setSelectedCRM] = useState<string>('All');
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [minScore, setMinScore] = useState<number>(0);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New Lead Form State
  const [newForm, setNewForm] = useState({
    name: '',
    company: '',
    title: '',
    email: '',
    phone: '',
    industry: 'Software & SaaS',
    region: 'North America' as Lead['region'],
    companySize: '201-1000' as Lead['companySize'],
    annualRevenue: 50000000,
    crmSource: 'Salesforce' as CRMSource,
    dealValue: 150000,
    assignedOwner: 'Sarah Jenkins',
    notes: ''
  });

  // Filtered Leads
  const filteredLeads = leads.filter(l => {
    if (selectedCRM !== 'All' && l.crmSource !== selectedCRM) return false;
    if (selectedStage !== 'All' && l.stage !== selectedStage) return false;
    if (l.score < minScore) return false;
    return true;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLead({
      ...newForm,
      externalCrmId: `${newForm.crmSource.slice(0, 2).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      score: 75,
      stage: 'New',
      conversionProbability: 30,
      engagementScore: 70,
      lastActivity: 'Just now',
      tags: ['Inbound', 'Newly Created']
    });
    setShowAddModal(false);
    setNewForm({
      name: '',
      company: '',
      title: '',
      email: '',
      phone: '',
      industry: 'Software & SaaS',
      region: 'North America',
      companySize: '201-1000',
      annualRevenue: 50000000,
      crmSource: 'Salesforce',
      dealValue: 150000,
      assignedOwner: 'Sarah Jenkins',
      notes: ''
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Header Controls */}
      <div className="glass-panel p-5 rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">Unified Multi-CRM Lead Tracker</h2>
            <p className="text-xs text-gray-400">
              Showing {filteredLeads.length} of {leads.length} records aggregated across Salesforce, HubSpot, Zoho, and Dynamics CRM.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Ingest New Lead</span>
          </button>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs pt-2 border-t border-gray-800/80">
          
          {/* CRM Source Filter */}
          <div>
            <label className="block text-gray-400 font-medium mb-1">CRM Origin</label>
            <select
              value={selectedCRM}
              onChange={(e) => setSelectedCRM(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-1.5 text-gray-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="All">All CRM Sources (4/4)</option>
              <option value="Salesforce">Salesforce CRM</option>
              <option value="HubSpot">HubSpot CRM</option>
              <option value="Zoho">Zoho CRM</option>
              <option value="Microsoft Dynamics">Microsoft Dynamics CRM</option>
            </select>
          </div>

          {/* Deal Stage Filter */}
          <div>
            <label className="block text-gray-400 font-medium mb-1">Deal Stage</label>
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-1.5 text-gray-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="All">All Stages</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Demo Scheduled">Demo Scheduled</option>
              <option value="Proposal Sent">Proposal Sent</option>
              <option value="Negotiating">Negotiating</option>
              <option value="Closed Won">Closed Won</option>
              <option value="Closed Lost">Closed Lost</option>
            </select>
          </div>

          {/* Min Score Slider */}
          <div>
            <div className="flex justify-between text-gray-400 font-medium mb-1">
              <span>Min Score Filter</span>
              <span className="text-indigo-400 font-bold">{minScore}+</span>
            </div>
            <input
              type="range"
              min="0"
              max="95"
              step="5"
              value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              className="w-full accent-indigo-500 bg-gray-900 rounded-lg h-2"
            />
          </div>

          {/* Reset Filters Button */}
          <div className="flex items-end">
            <button
              onClick={() => { setSelectedCRM('All'); setSelectedStage('All'); setMinScore(0); }}
              className="w-full py-1.5 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-lg text-gray-400 hover:text-white transition-all text-xs"
            >
              Reset Filters
            </button>
          </div>

        </div>
      </div>

      {/* Main Leads Table */}
      <div className="glass-panel rounded-2xl overflow-hidden border border-gray-800/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-gray-950/80 text-gray-400 uppercase tracking-wider font-semibold border-b border-gray-800/80">
              <tr>
                <th className="py-3 px-4">Lead / Company</th>
                <th className="py-3 px-4">CRM Origin</th>
                <th className="py-3 px-4">Lead Score</th>
                <th className="py-3 px-4">Stage</th>
                <th className="py-3 px-4">Deal Value</th>
                <th className="py-3 px-4">Industry / Region</th>
                <th className="py-3 px-4">Owner</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {filteredLeads.map((lead) => (
                <tr 
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="hover:bg-gray-900/60 transition-colors cursor-pointer"
                >
                  {/* Name & Company */}
                  <td className="py-3 px-4">
                    <div className="font-bold text-white text-sm">{lead.name}</div>
                    <div className="text-gray-400 text-xs flex items-center gap-1">
                      <Building2 className="w-3 h-3 text-indigo-400" />
                      <span>{lead.company}</span>
                    </div>
                  </td>

                  {/* CRM Origin Pill */}
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border ${crmBadges[lead.crmSource]}`}>
                      {lead.crmSource}
                    </span>
                  </td>

                  {/* Lead Score Indicator */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                        lead.score >= 85 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                        lead.score >= 70 ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40' :
                        'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      }`}>
                        {lead.score}
                      </div>
                      <div className="hidden sm:block text-[10px] text-gray-400">
                        {lead.score >= 85 ? 'High Intent' : 'Warm Lead'}
                      </div>
                    </div>
                  </td>

                  {/* Stage Dropdown Selector */}
                  <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={lead.stage}
                      onChange={(e) => onUpdateLeadStage(lead.id, e.target.value as DealStage)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border focus:outline-none ${stageColors[lead.stage]}`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Demo Scheduled">Demo Scheduled</option>
                      <option value="Proposal Sent">Proposal Sent</option>
                      <option value="Negotiating">Negotiating</option>
                      <option value="Closed Won">Closed Won</option>
                      <option value="Closed Lost">Closed Lost</option>
                    </select>
                  </td>

                  {/* Deal Value */}
                  <td className="py-3 px-4 font-bold text-white">
                    ${lead.dealValue.toLocaleString()}
                  </td>

                  {/* Industry / Region */}
                  <td className="py-3 px-4 text-gray-400">
                    <div>{lead.industry}</div>
                    <div className="text-[10px] text-gray-500">{lead.region}</div>
                  </td>

                  {/* Owner */}
                  <td className="py-3 px-4 text-gray-300">
                    {lead.assignedOwner}
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedLead(lead); }}
                      className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg text-xs font-medium border border-gray-700 transition-all"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Details Modal Drawer */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl glass-panel bg-gray-950 border border-gray-800 rounded-2xl p-6 space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-start justify-between">
              <div>
                <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${crmBadges[selectedLead.crmSource]}`}>
                  {selectedLead.crmSource} ({selectedLead.externalCrmId})
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">{selectedLead.name}</h3>
                <p className="text-sm text-indigo-400">{selectedLead.title} @ {selectedLead.company}</p>
              </div>

              <button
                onClick={() => setSelectedLead(null)}
                className="p-1 rounded-lg bg-gray-900 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-gray-900 border border-gray-800">
                <span className="text-gray-400 block">Lead Score</span>
                <span className="text-lg font-bold text-emerald-400">{selectedLead.score} / 100</span>
              </div>
              <div className="p-3 rounded-xl bg-gray-900 border border-gray-800">
                <span className="text-gray-400 block">Deal Value</span>
                <span className="text-lg font-bold text-white">${selectedLead.dealValue.toLocaleString()}</span>
              </div>
              <div className="p-3 rounded-xl bg-gray-900 border border-gray-800">
                <span className="text-gray-400 block">Win Probability</span>
                <span className="text-lg font-bold text-indigo-400">{selectedLead.conversionProbability}%</span>
              </div>
              <div className="p-3 rounded-xl bg-gray-900 border border-gray-800">
                <span className="text-gray-400 block">Company Size</span>
                <span className="text-lg font-bold text-gray-200">{selectedLead.companySize}</span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-gray-400">Firmographics & Telemetry</h4>
              <div className="grid grid-cols-2 gap-3 text-gray-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-indigo-400" />
                  <span>{selectedLead.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-indigo-400" />
                  <span>{selectedLead.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-indigo-400" />
                  <span>Owner: {selectedLead.assignedOwner}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-400" />
                  <span>Annual Rev: ${(selectedLead.annualRevenue / 1000000).toFixed(1)}M</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gray-900/80 border border-gray-800 text-xs space-y-1">
              <span className="font-semibold text-gray-400 block">Executive Notes</span>
              <p className="text-gray-200">{selectedLead.notes}</p>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-gray-800">
              <button
                onClick={() => setSelectedLead(null)}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-xl text-xs font-semibold"
              >
                Close Drawer
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAddSubmit} className="w-full max-w-lg glass-panel bg-gray-950 border border-gray-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Ingest Lead to CRM Pipeline</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-gray-400 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={newForm.name}
                  onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                  placeholder="e.g. David Vance"
                  className="w-full bg-gray-900 border border-gray-800 rounded-lg p-2 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Company</label>
                <input
                  required
                  type="text"
                  value={newForm.company}
                  onChange={(e) => setNewForm({ ...newForm, company: e.target.value })}
                  placeholder="e.g. CyberDefense Inc"
                  className="w-full bg-gray-900 border border-gray-800 rounded-lg p-2 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Title</label>
                <input
                  required
                  type="text"
                  value={newForm.title}
                  onChange={(e) => setNewForm({ ...newForm, title: e.target.value })}
                  placeholder="e.g. Chief Security Officer"
                  className="w-full bg-gray-900 border border-gray-800 rounded-lg p-2 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Email</label>
                <input
                  required
                  type="email"
                  value={newForm.email}
                  onChange={(e) => setNewForm({ ...newForm, email: e.target.value })}
                  placeholder="david@cyberdefense.com"
                  className="w-full bg-gray-900 border border-gray-800 rounded-lg p-2 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Target CRM</label>
                <select
                  value={newForm.crmSource}
                  onChange={(e) => setNewForm({ ...newForm, crmSource: e.target.value as CRMSource })}
                  className="w-full bg-gray-900 border border-gray-800 rounded-lg p-2 text-white"
                >
                  <option value="Salesforce">Salesforce CRM</option>
                  <option value="HubSpot">HubSpot CRM</option>
                  <option value="Zoho">Zoho CRM</option>
                  <option value="Microsoft Dynamics">Microsoft Dynamics CRM</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Deal Value ($)</label>
                <input
                  type="number"
                  value={newForm.dealValue}
                  onChange={(e) => setNewForm({ ...newForm, dealValue: Number(e.target.value) })}
                  className="w-full bg-gray-900 border border-gray-800 rounded-lg p-2 text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-gray-800">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold"
              >
                Create & Trigger Scoring
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
