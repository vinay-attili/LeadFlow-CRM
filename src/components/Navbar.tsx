import React from 'react';
import { 
  Zap, 
  RefreshCw, 
  Search, 
  Database,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import type { CRMStatus, CRMSource } from '../types/crm';

interface NavbarProps {
  crmStatuses: CRMStatus[];
  isLiveStreaming: boolean;
  onToggleLiveStream: () => void;
  onManualSync: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const crmLogos: Record<CRMSource, { color: string; label: string }> = {
  Salesforce: { color: 'text-sky-400 bg-sky-950/60 border-sky-800/50', label: 'SFDC' },
  HubSpot: { color: 'text-amber-400 bg-amber-950/60 border-amber-800/50', label: 'HS' },
  Zoho: { color: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/50', label: 'ZOHO' },
  'Microsoft Dynamics': { color: 'text-indigo-400 bg-indigo-950/60 border-indigo-800/50', label: 'MSD' }
};

export const Navbar: React.FC<NavbarProps> = ({
  crmStatuses,
  isLiveStreaming,
  onToggleLiveStream,
  onManualSync,
  searchQuery,
  onSearchChange
}) => {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-gray-800/80 bg-gray-950/90 backdrop-blur-md px-4 lg:px-6 py-3">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-white via-gray-200 to-indigo-300 bg-clip-text text-transparent tracking-tight">
                LeadFlow CRM
              </h1>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                v2.4 Enterprise
              </span>
            </div>
            <p className="text-xs text-gray-400 hidden sm:block">
              Unified Multi-CRM & Power BI Real-Time Analytics Engine
            </p>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="relative w-full md:w-80 lg:w-96">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search leads, companies, CRM IDs, or industries..."
            className="w-full pl-9 pr-4 py-2 bg-gray-900/80 border border-gray-800 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
        </div>

        {/* Sync Controls & Multi-CRM Status Pills */}
        <div className="flex items-center flex-wrap gap-2">
          
          {/* CRM Status Pills */}
          <div className="hidden xl:flex items-center gap-1.5 bg-gray-900/90 border border-gray-800/80 p-1.5 rounded-lg">
            {crmStatuses.map((crm) => {
              const info = crmLogos[crm.source];
              return (
                <div 
                  key={crm.source}
                  title={`${crm.source}: ${crm.status} (${crm.totalRecordsSynced.toLocaleString()} records, ${crm.syncLatencyMs}ms)`}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${info.color}`}
                >
                  <span className="font-bold">{info.label}</span>
                  {crm.status === 'Connected' ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-3 h-3 text-amber-400" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Live Ingestion Stream Toggle */}
          <button
            onClick={onToggleLiveStream}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              isLiveStreaming
                ? 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300 hover:bg-emerald-900/60'
                : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-gray-200'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isLiveStreaming ? 'bg-emerald-400 live-indicator' : 'bg-gray-500'}`} />
            {isLiveStreaming ? 'Real-Time Stream ACTIVE' : 'Stream Paused'}
          </button>

          {/* Manual Sync Button */}
          <button
            onClick={onManualSync}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium shadow-md shadow-indigo-600/20 active:scale-95 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync All CRMs</span>
          </button>

          {/* Power BI Ready Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-lg text-xs font-semibold text-amber-400">
            <Database className="w-3.5 h-3.5" />
            <span>Power BI Link</span>
          </div>

        </div>

      </div>
    </header>
  );
};
