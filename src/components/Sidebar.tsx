import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Sliders, 
  BarChart3, 
  Compass, 
  Download, 
  Layers,
  ChevronRight
} from 'lucide-react';

export type TabType = 'overview' | 'leads' | 'scoring' | 'analytics' | 'intelligence' | 'exports';

interface SidebarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  totalLeadsCount: number;
  unqualifiedCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  totalLeadsCount,
  unqualifiedCount: _unqualifiedCount
}) => {
  const menuItems: { id: TabType; label: string; icon: React.ReactNode; badge?: string | number }[] = [
    { id: 'overview', label: 'Executive Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'leads', label: 'Multi-CRM Lead Tracker', icon: <Users className="w-4 h-4" />, badge: totalLeadsCount },
    { id: 'scoring', label: 'Lead Scoring Engine', icon: <Sliders className="w-4 h-4" /> },
    { id: 'analytics', label: 'Power BI Analytics Hub', icon: <BarChart3 className="w-4 h-4" />, badge: 'Live' },
    { id: 'intelligence', label: 'Market Intelligence & GTM', icon: <Compass className="w-4 h-4" /> },
    { id: 'exports', label: 'Dataset & Power BI Export', icon: <Download className="w-4 h-4" /> }
  ];

  return (
    <aside className="w-full lg:w-64 glass-panel border-r border-gray-800/80 bg-gray-950/60 p-4 flex flex-col justify-between shrink-0">
      <div className="space-y-6">
        
        {/* Navigation Category */}
        <div>
          <div className="px-3 mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-gray-400">
            <span>CRM Navigation</span>
            <Layers className="w-3.5 h-3.5 text-gray-500" />
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white shadow-lg shadow-indigo-600/25 border border-indigo-500/30'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-gray-900/80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-white' : 'text-gray-400'}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span className={`px-2 py-0.5 text-xs rounded-full font-bold ${
                      isActive 
                        ? 'bg-white/20 text-white' 
                        : 'bg-gray-800 text-indigo-400 border border-gray-700'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Integrated CRM Matrix Summary */}
        <div className="p-3.5 rounded-xl bg-gray-900/80 border border-gray-800/80 space-y-3">
          <div className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center justify-between">
            <span>Multi-CRM Sources</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded-lg bg-gray-950/60 border border-sky-900/40 text-sky-300 flex items-center justify-between">
              <span className="font-semibold">Salesforce</span>
              <span className="text-[10px] bg-sky-950 px-1.5 py-0.5 rounded border border-sky-800">42%</span>
            </div>
            <div className="p-2 rounded-lg bg-gray-950/60 border border-amber-900/40 text-amber-300 flex items-center justify-between">
              <span className="font-semibold">HubSpot</span>
              <span className="text-[10px] bg-amber-950 px-1.5 py-0.5 rounded border border-amber-800">28%</span>
            </div>
            <div className="p-2 rounded-lg bg-gray-950/60 border border-emerald-900/40 text-emerald-300 flex items-center justify-between">
              <span className="font-semibold">Zoho</span>
              <span className="text-[10px] bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">18%</span>
            </div>
            <div className="p-2 rounded-lg bg-gray-950/60 border border-indigo-900/40 text-indigo-300 flex items-center justify-between">
              <span className="font-semibold">Dynamics</span>
              <span className="text-[10px] bg-indigo-950 px-1.5 py-0.5 rounded border border-indigo-800">12%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Consultative Selling Callout */}
      <div className="mt-6 p-3.5 rounded-xl bg-gradient-to-br from-indigo-950/70 via-purple-950/50 to-gray-900/80 border border-indigo-500/20 text-xs space-y-2">
        <div className="font-semibold text-indigo-300 flex items-center justify-between">
          <span>Consultative Sales Playbook</span>
          <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
        </div>
        <p className="text-gray-400 leading-relaxed text-[11px]">
          Enterprise leads scored &gt; 85 are auto-matched with GTM solution playbooks.
        </p>
      </div>
    </aside>
  );
};
