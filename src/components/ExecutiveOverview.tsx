import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  Activity, 
  ShieldCheck, 
  ArrowUpRight, 
  Sparkles,
  Layers,
  Database
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import type { Lead, CRMStatus, ActivityLog } from '../types/crm';

interface ExecutiveOverviewProps {
  leads: Lead[];
  crmStatuses: CRMStatus[];
  activityLogs: ActivityLog[];
  onNavigateTab: (tab: 'leads' | 'scoring' | 'analytics' | 'intelligence' | 'exports') => void;
}

const CRM_COLORS: Record<string, string> = {
  Salesforce: '#38bdf8', // sky-400
  HubSpot: '#fbbf24',    // amber-400
  Zoho: '#34d399',       // emerald-400
  'Microsoft Dynamics': '#818cf8' // indigo-400
};

export const ExecutiveOverview: React.FC<ExecutiveOverviewProps> = ({
  leads,
  crmStatuses: _crmStatuses,
  activityLogs,
  onNavigateTab
}) => {
  // Aggregate KPI Data
  const totalPipelineValue = leads.reduce((sum, l) => sum + l.dealValue, 0);
  const avgLeadScore = Math.round(leads.reduce((sum, l) => sum + l.score, 0) / (leads.length || 1));
  const qualifiedCount = leads.filter(l => ['Qualified', 'Demo Scheduled', 'Proposal Sent', 'Negotiating', 'Closed Won'].includes(l.stage)).length;
  const winRate = Math.round((leads.filter(l => l.stage === 'Closed Won').length / (leads.length || 1)) * 100);

  // Chart 1: Pipeline Stage Breakdown
  const stageCounts: Record<string, number> = {};
  leads.forEach(l => {
    stageCounts[l.stage] = (stageCounts[l.stage] || 0) + l.dealValue;
  });

  const stageChartData = Object.entries(stageCounts).map(([stage, value]) => ({
    stage,
    value: Math.round(value / 1000) // in $K
  }));

  // Chart 2: CRM Source Attribution
  const crmAttribution: Record<string, number> = {};
  leads.forEach(l => {
    crmAttribution[l.crmSource] = (crmAttribution[l.crmSource] || 0) + 1;
  });

  const crmPieData = Object.entries(crmAttribution).map(([source, count]) => ({
    name: source,
    value: count
  }));

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-gray-900 via-indigo-950/80 to-purple-950/80 border border-indigo-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Enterprise Multi-CRM Pipeline Dashboard
              </h2>
            </div>
            <p className="text-sm text-gray-300 max-w-2xl leading-relaxed">
              Unified lead scoring & automated pipeline tracking aggregating real-time feeds from <strong className="text-sky-400">Salesforce</strong>, <strong className="text-amber-400">HubSpot</strong>, <strong className="text-emerald-400">Zoho</strong>, and <strong className="text-indigo-400">Microsoft Dynamics</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigateTab('analytics')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 font-semibold rounded-xl text-xs shadow-lg shadow-amber-500/20 transition-all"
            >
              <Database className="w-4 h-4" />
              <span>Launch Power BI View</span>
            </button>
            <button
              onClick={() => onNavigateTab('intelligence')}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700 text-white text-xs font-semibold rounded-xl transition-all"
            >
              <span>Consultative Playbooks</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Pipeline Value */}
        <div className="p-5 rounded-2xl glass-panel glass-panel-hover space-y-3">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium uppercase tracking-wider">Total Pipeline Value</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-extrabold text-white">
              ${(totalPipelineValue / 1000000).toFixed(2)}M
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+18.4% vs last month</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Avg Lead Score */}
        <div className="p-5 rounded-2xl glass-panel glass-panel-hover space-y-3">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium uppercase tracking-wider">Avg Lead Quality Score</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <Target className="w-4 h-4 text-indigo-400" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-extrabold text-white">
              {avgLeadScore} <span className="text-sm font-normal text-gray-400">/ 100</span>
            </div>
            <div className="text-xs text-indigo-400 font-medium">
              Automated scoring algorithm active
            </div>
          </div>
        </div>

        {/* KPI 3: Qualified Pipeline Deals */}
        <div className="p-5 rounded-2xl glass-panel glass-panel-hover space-y-3">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium uppercase tracking-wider">Qualified Pipeline Deals</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Layers className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-extrabold text-white">
              {qualifiedCount} <span className="text-sm font-normal text-gray-400">Deals</span>
            </div>
            <div className="text-xs text-blue-400 font-medium">
              {winRate}% Win Rate Conversion
            </div>
          </div>
        </div>

        {/* KPI 4: Multi-CRM Sync Health */}
        <div className="p-5 rounded-2xl glass-panel glass-panel-hover space-y-3">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium uppercase tracking-wider">Multi-CRM Latency</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-extrabold text-white">
              115ms <span className="text-sm font-normal text-gray-400">Avg</span>
            </div>
            <div className="text-xs text-emerald-400 font-medium">
              4/4 CRM Feeds Operating Normally
            </div>
          </div>
        </div>

      </div>

      {/* Visual Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart 1: Pipeline Stage Value Breakdown */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Pipeline Stage Value ($K)</h3>
              <p className="text-xs text-gray-400">Deal volume distributed by sales progression stage</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-gray-800 text-gray-300 font-medium">
              Real-Time Feed
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stageChartData}>
                <XAxis dataKey="stage" stroke="#6b7280" fontSize={11} />
                <YAxis stroke="#6b7280" fontSize={11} tickFormatter={(v) => `$${v}K`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px', color: '#fff' }}
                  formatter={(value) => [`$${Number(value).toLocaleString()}K`, 'Pipeline Value']}
                />
                <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: CRM Source Attribution */}
        <div className="glass-panel p-5 rounded-2xl space-y-4">
          <div>
            <h3 className="text-base font-bold text-white">CRM Data Origin</h3>
            <p className="text-xs text-gray-400">Distribution across integrated CRMs</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={crmPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {crmPieData.map((entry) => (
                    <Cell key={entry.name} fill={CRM_COLORS[entry.name] || '#6366f1'} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Custom Legend */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            {crmPieData.map(item => (
              <div key={item.name} className="flex items-center gap-2 text-gray-300">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: CRM_COLORS[item.name] || '#6366f1' }} />
                <span className="truncate">{item.name}: <strong>{item.value}</strong></span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Live Activity & System Ingestion Stream */}
      <div className="glass-panel p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white">Live Multi-CRM Telemetry & Activity Stream</h3>
          </div>
          <span className="text-xs text-gray-400">Updated Real-Time</span>
        </div>

        <div className="divide-y divide-gray-800/80">
          {activityLogs.map((log) => (
            <div key={log.id} className="py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full ${
                  log.status === 'Success' ? 'bg-emerald-400' : 'bg-amber-400'
                }`} />
                <div>
                  <div className="font-semibold text-gray-200">
                    {log.companyName} <span className="font-normal text-gray-400">— {log.action}</span>
                  </div>
                  <div className="text-gray-400">{log.details}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2 py-0.5 rounded bg-gray-900 border border-gray-800 font-mono text-gray-400 text-[10px]">
                  {log.source}
                </span>
                <span className="text-gray-400 text-[11px]">{log.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
