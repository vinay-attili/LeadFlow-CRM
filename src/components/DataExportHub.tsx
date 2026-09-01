import React from 'react';
import { Download, Database, Code, Table, FileSpreadsheet } from 'lucide-react';
import type { Lead, ForecastMetric } from '../types/crm';
import { exportLeadsToCSV, exportForecastToCSV, exportDatasetToJSON } from '../services/exportService';

interface DataExportHubProps {
  leads: Lead[];
  forecastMetrics: ForecastMetric[];
}

export const DataExportHub: React.FC<DataExportHubProps> = ({ leads, forecastMetrics }) => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white">Power BI & Multi-CRM Dataset Export Hub</h2>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Download formatted CSV and JSON datasets optimized for Power BI Desktop, Power BI Service, Excel, and CRM sync.
          </p>
        </div>

        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold">
          {leads.length} Records Formatted
        </span>
      </div>

      {/* Export Options Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Export Option 1: Full Leads CSV */}
        <div className="glass-panel p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Full Pipeline Leads (CSV)</h3>
            <p className="text-xs text-gray-400">
              Includes all 20+ firmographic, revenue, deal stage, and score fields for every lead.
            </p>
          </div>

          <button
            onClick={() => exportLeadsToCSV(leads)}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Leads CSV</span>
          </button>
        </div>

        {/* Export Option 2: Revenue Forecast CSV */}
        <div className="glass-panel p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Table className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Revenue Forecasting Model (CSV)</h3>
            <p className="text-xs text-gray-400">
              Monthly expected revenue, commit revenue, best case scenario, and quota targets.
            </p>
          </div>

          <button
            onClick={() => exportForecastToCSV(forecastMetrics)}
            className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Forecast CSV</span>
          </button>
        </div>

        {/* Export Option 3: Unified Power BI JSON */}
        <div className="glass-panel p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <Code className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Unified Power BI Dataset (JSON)</h3>
            <p className="text-xs text-gray-400">
              Complete JSON dataset with relational schemas and metadata for DirectQuery APIs.
            </p>
          </div>

          <button
            onClick={() => exportDatasetToJSON(leads, forecastMetrics)}
            className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-purple-600/20 transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download JSON Dataset</span>
          </button>
        </div>

      </div>

      {/* Dataset Schema Preview */}
      <div className="glass-panel p-5 rounded-2xl space-y-3">
        <h4 className="text-sm font-bold text-white flex items-center gap-2">
          <Database className="w-4 h-4 text-indigo-400" />
          <span>Active Dataset Field Schema</span>
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-gray-300">
          <div className="p-2.5 rounded-lg bg-gray-900 border border-gray-800">
            <span className="font-bold text-indigo-400">Lead ID:</span> String (Unique)
          </div>
          <div className="p-2.5 rounded-lg bg-gray-900 border border-gray-800">
            <span className="font-bold text-indigo-400">CRM Origin:</span> Enum (SFDC, HS, ZOHO, MSD)
          </div>
          <div className="p-2.5 rounded-lg bg-gray-900 border border-gray-800">
            <span className="font-bold text-indigo-400">Lead Score:</span> Integer (0 - 100)
          </div>
          <div className="p-2.5 rounded-lg bg-gray-900 border border-gray-800">
            <span className="font-bold text-indigo-400">Deal Value:</span> Currency USD
          </div>
        </div>
      </div>

    </div>
  );
};
