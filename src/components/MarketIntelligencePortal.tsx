import React, { useState } from 'react';
import { 
  Compass, 
  Lightbulb, 
  Target, 
  ShieldAlert, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import type { MarketInsight } from '../types/crm';

interface MarketIntelligencePortalProps {
  insights: MarketInsight[];
}

export const MarketIntelligencePortal: React.FC<MarketIntelligencePortalProps> = ({ insights }) => {
  const [selectedInsight, setSelectedInsight] = useState<MarketInsight>(insights[0]);

  const categoryIcons: Record<string, React.ReactNode> = {
    'GTM Strategy': <Target className="w-4 h-4 text-sky-400" />,
    'Competitor Threat': <ShieldAlert className="w-4 h-4 text-rose-400" />,
    'Expansion Signal': <Lightbulb className="w-4 h-4 text-amber-400" />,
    'Solution Playbook': <BookOpen className="w-4 h-4 text-indigo-400" />
  };

  const impactBadges: Record<string, string> = {
    Critical: 'bg-rose-950/80 text-rose-400 border-rose-800',
    High: 'bg-amber-950/80 text-amber-400 border-amber-800',
    Medium: 'bg-indigo-950/80 text-indigo-300 border-indigo-800'
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white">Market Intelligence & Consultative Selling Hub</h2>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Empowering sales teams with solution selling insights, GTM opportunity identification, and account expansion playbooks.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Solution Selling Matrix Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Insight Cards List */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Market Intelligence Briefings</h3>

          {insights.map((item) => {
            const isSelected = selectedInsight.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedInsight(item)}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${
                  isSelected
                    ? 'bg-gray-900 border-indigo-500/60 shadow-lg shadow-indigo-500/10'
                    : 'glass-panel border-gray-800/80 hover:border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {categoryIcons[item.category]}
                    <span className="text-xs font-bold text-gray-200">{item.category}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${impactBadges[item.impact]}`}>
                    {item.impact}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white mb-1">{item.title}</h4>
                <p className="text-xs text-gray-400 line-clamp-2">{item.summary}</p>
                
                <div className="mt-3 flex items-center justify-between text-[11px] text-indigo-400 font-medium">
                  <span>{item.opportunityValue}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Insight Detail View */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl space-y-6">
          <div className="space-y-2 border-b border-gray-800 pb-4">
            <div className="flex items-center gap-2">
              {categoryIcons[selectedInsight.category]}
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">{selectedInsight.category}</span>
              <span className={`ml-auto px-2.5 py-0.5 rounded text-xs font-bold border ${impactBadges[selectedInsight.impact]}`}>
                {selectedInsight.impact} Priority
              </span>
            </div>

            <h3 className="text-xl font-bold text-white">{selectedInsight.title}</h3>
            <div className="text-xs font-semibold text-emerald-400">{selectedInsight.opportunityValue}</div>
          </div>

          {/* Strategic Executive Summary */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Executive Market Intelligence Summary</h4>
            <p className="text-sm text-gray-200 leading-relaxed bg-gray-900/80 p-4 rounded-xl border border-gray-800">
              {selectedInsight.summary}
            </p>
          </div>

          {/* Actionable Consultative Steps */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Tactical Solution Selling Playbook</h4>
            <div className="space-y-2">
              {selectedInsight.actionableSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-gray-900/50 border border-gray-800 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-gray-200 font-medium">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Target Industries */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Target Industry Alignment</h4>
            <div className="flex flex-wrap gap-2">
              {selectedInsight.targetIndustries.map((ind) => (
                <span key={ind} className="px-3 py-1 bg-gray-900 border border-gray-800 rounded-lg text-xs font-semibold text-gray-300">
                  {ind}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
