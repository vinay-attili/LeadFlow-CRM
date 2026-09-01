import React, { useState } from 'react';
import { 
  Database, 
  Download, 
  TrendingUp, 
  SlidersHorizontal,
  CheckCircle,
  Copy,
  Calendar
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import type { ForecastMetric, Lead } from '../types/crm';
import { exportForecastToCSV, exportDatasetToJSON } from '../services/exportService';

interface PowerBIAnalyticsHubProps {
  forecastMetrics: ForecastMetric[];
  leads: Lead[];
}

export const PowerBIAnalyticsHub: React.FC<PowerBIAnalyticsHubProps> = ({
  forecastMetrics,
  leads
}) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All Regions');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All Industries');
  const [copiedScript, setCopiedScript] = useState<boolean>(false);

  const totalForecastExpected = forecastMetrics.reduce((acc, f) => acc + f.expectedRevenue, 0);
  const totalForecastCommit = forecastMetrics.reduce((acc, f) => acc + f.commitRevenue, 0);
  const totalTargetQuota = forecastMetrics.reduce((acc, f) => acc + f.targetQuota, 0);
  const quotaAttainment = Math.round((totalForecastExpected / (totalTargetQuota || 1)) * 100);

  const powerBIQueryCode = `let
    Source = Json.Document(Web.Contents("https://api.leadflow-crm.com/v2/powerbi/dataset")),
    PipelineLeads = Table.FromRecords(Source[pipelineLeads]),
    RevenueForecast = Table.FromRecords(Source[revenueForecast])
in
    PipelineLeads`;

  const handleCopyScript = () => {
    navigator.clipboard.writeText(powerBIQueryCode);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Power BI Header Bar */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/80 via-gray-900 to-indigo-950/80 border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">Power BI Embedded Real-Time Analytics</h2>
              <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                Direct Query Active
              </span>
            </div>
            <p className="text-xs text-gray-300">
              Interactive sales forecasting, pipeline revenue velocity, and cross-CRM attribution reporting.
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center flex-wrap gap-2">
          <button
            onClick={() => exportForecastToCSV(forecastMetrics)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg text-xs font-semibold border border-gray-700 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Forecast CSV</span>
          </button>
          <button
            onClick={() => exportDatasetToJSON(leads, forecastMetrics)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-gray-950 rounded-lg text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Power BI JSON Schema</span>
          </button>
        </div>
      </div>

      {/* Slicers Control Bar */}
      <div className="glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider">
          <SlidersHorizontal className="w-4 h-4" />
          <span>Interactive Power BI Slicers</span>
        </div>

        <div className="flex items-center flex-wrap gap-3">
          
          {/* Region Slicer */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 font-medium">Region:</span>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-gray-900 border border-gray-800 rounded-lg px-2.5 py-1 text-gray-200 focus:outline-none"
            >
              <option value="All Regions">All Regions (Global)</option>
              <option value="North America">North America</option>
              <option value="EMEA">EMEA</option>
              <option value="APAC">APAC</option>
              <option value="LATAM">LATAM</option>
            </select>
          </div>

          {/* Industry Slicer */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 font-medium">Industry:</span>
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="bg-gray-900 border border-gray-800 rounded-lg px-2.5 py-1 text-gray-200 focus:outline-none"
            >
              <option value="All Industries">All Industries</option>
              <option value="Financial Technology">Financial Technology</option>
              <option value="Healthcare & Pharma">Healthcare & Pharma</option>
              <option value="Logistics & Supply Chain">Logistics & Supply Chain</option>
              <option value="Software & SaaS">Software & SaaS</option>
            </select>
          </div>

          {/* Time Horizon Indicator */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-900 border border-gray-800 rounded-lg text-gray-300">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <span>Q3 2026 Rolling Forecast</span>
          </div>

        </div>
      </div>

      {/* KPI Cards Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="p-4 rounded-xl glass-panel space-y-1">
          <span className="text-xs text-gray-400 font-medium uppercase">Expected Revenue Forecast</span>
          <div className="text-2xl font-extrabold text-white">${(totalForecastExpected / 1000000).toFixed(2)}M</div>
          <div className="text-xs text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{quotaAttainment}% Quota Target Attainment</span>
          </div>
        </div>

        <div className="p-4 rounded-xl glass-panel space-y-1">
          <span className="text-xs text-gray-400 font-medium uppercase">Commit Revenue (High Certainty)</span>
          <div className="text-2xl font-extrabold text-indigo-400">${(totalForecastCommit / 1000000).toFixed(2)}M</div>
          <div className="text-xs text-indigo-300">85%+ Deal Stage Certainty</div>
        </div>

        <div className="p-4 rounded-xl glass-panel space-y-1">
          <span className="text-xs text-gray-400 font-medium uppercase">Target Quota Goal</span>
          <div className="text-2xl font-extrabold text-amber-400">${(totalTargetQuota / 1000000).toFixed(2)}M</div>
          <div className="text-xs text-gray-400">Board Approved FY26 Goal</div>
        </div>

      </div>

      {/* Main Revenue Forecasting Area Chart */}
      <div className="glass-panel p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Power BI Revenue Forecasting Model ($)</h3>
            <p className="text-xs text-gray-400">Comparing Expected Revenue, Commit Revenue, and Target Quotas over time</p>
          </div>
          <span className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
            AI Predictive Confidence
          </span>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastMetrics}>
              <defs>
                <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorCommit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#6b7280" fontSize={11} />
              <YAxis stroke="#6b7280" fontSize={11} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px', color: '#fff' }}
                formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Value']}
              />
              <Legend wrapperStyle={{ paddingTop: '10px' }} />
              <Area type="monotone" dataKey="expectedRevenue" name="Expected Revenue" stroke="#38bdf8" fillOpacity={1} fill="url(#colorExpected)" strokeWidth={2} />
              <Area type="monotone" dataKey="commitRevenue" name="Commit Revenue" stroke="#818cf8" fillOpacity={1} fill="url(#colorCommit)" strokeWidth={2} />
              <Area type="monotone" dataKey="targetQuota" name="Target Quota" stroke="#f59e0b" strokeDasharray="5 5" fillOpacity={0} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Power Query M-Code Snippet for Desktop Import */}
      <div className="glass-panel p-5 rounded-2xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-amber-400" />
            <h4 className="text-sm font-bold text-white">Power BI Desktop Direct Query Snippet (M-Code)</h4>
          </div>
          <button
            onClick={handleCopyScript}
            className="flex items-center gap-1.5 px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg text-xs font-medium border border-gray-700 transition-all"
          >
            {copiedScript ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedScript ? 'Copied M-Code' : 'Copy M-Code'}</span>
          </button>
        </div>

        <pre className="p-4 rounded-xl bg-gray-950 border border-gray-800 text-xs font-mono text-amber-300 overflow-x-auto">
          {powerBIQueryCode}
        </pre>
      </div>

    </div>
  );
};
