import React from 'react';
import { Sliders, RefreshCw, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { ScoringWeights, Lead } from '../types/crm';

interface LeadScoringEngineProps {
  weights: ScoringWeights;
  onUpdateWeights: (newWeights: ScoringWeights) => void;
  leads: Lead[];
  onRecalculateAllScores: () => void;
}

export const LeadScoringEngine: React.FC<LeadScoringEngineProps> = ({
  weights,
  onUpdateWeights,
  leads,
  onRecalculateAllScores
}) => {
  const handleChange = (key: keyof ScoringWeights, value: number) => {
    onUpdateWeights({
      ...weights,
      [key]: value
    });
  };

  const highScoringCount = leads.filter(l => l.score >= 85).length;
  const warmLeadsCount = leads.filter(l => l.score >= 70 && l.score < 85).length;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white">Automated Lead Scoring Matrix</h2>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Dynamic qualification engine prioritizing leads across Salesforce, HubSpot, Zoho, and Dynamics CRM.
          </p>
        </div>

        <button
          onClick={onRecalculateAllScores}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-600/25 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Apply Scoring & Update CRMs</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sliders Form (2 Columns) */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Algorithm Weight Parameters</span>
          </h3>

          <div className="space-y-5 text-xs">
            
            {/* Slider 1: Firmographics */}
            <div className="space-y-2 p-4 rounded-xl bg-gray-900/80 border border-gray-800">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-bold text-white text-sm">Firmographic & Company Size</span>
                  <p className="text-gray-400 text-[11px]">Evaluates enterprise tier, employee count (5000+ gives max score)</p>
                </div>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 font-bold rounded-lg border border-indigo-500/30 text-sm">
                  {weights.firmographicWeight}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={weights.firmographicWeight}
                onChange={(e) => handleChange('firmographicWeight', Number(e.target.value))}
                className="w-full accent-indigo-500 bg-gray-800 rounded-lg h-2"
              />
            </div>

            {/* Slider 2: Budget & Annual Revenue */}
            <div className="space-y-2 p-4 rounded-xl bg-gray-900/80 border border-gray-800">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-bold text-white text-sm">Annual Revenue & Budget Threshold</span>
                  <p className="text-gray-400 text-[11px]">Prioritizes organizations with &gt;$100M ARR</p>
                </div>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 font-bold rounded-lg border border-indigo-500/30 text-sm">
                  {weights.budgetRevenueWeight}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={weights.budgetRevenueWeight}
                onChange={(e) => handleChange('budgetRevenueWeight', Number(e.target.value))}
                className="w-full accent-indigo-500 bg-gray-800 rounded-lg h-2"
              />
            </div>

            {/* Slider 3: Decision Maker Title */}
            <div className="space-y-2 p-4 rounded-xl bg-gray-900/80 border border-gray-800">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-bold text-white text-sm">Decision Maker Persona (Title)</span>
                  <p className="text-gray-400 text-[11px]">Awards bonus multipliers to CIO, VP, and C-Suite executive titles</p>
                </div>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 font-bold rounded-lg border border-indigo-500/30 text-sm">
                  {weights.decisionMakerTitleWeight}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={weights.decisionMakerTitleWeight}
                onChange={(e) => handleChange('decisionMakerTitleWeight', Number(e.target.value))}
                className="w-full accent-indigo-500 bg-gray-800 rounded-lg h-2"
              />
            </div>

            {/* Slider 4: Digital Intent Signals */}
            <div className="space-y-2 p-4 rounded-xl bg-gray-900/80 border border-gray-800">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-bold text-white text-sm">Digital Intent & Engagement Signals</span>
                  <p className="text-gray-400 text-[11px]">Webinar attendance, whitepaper downloads, Power BI export requests</p>
                </div>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 font-bold rounded-lg border border-indigo-500/30 text-sm">
                  {weights.digitalIntentWeight}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={weights.digitalIntentWeight}
                onChange={(e) => handleChange('digitalIntentWeight', Number(e.target.value))}
                className="w-full accent-indigo-500 bg-gray-800 rounded-lg h-2"
              />
            </div>

            {/* Slider 5: Activity Recency */}
            <div className="space-y-2 p-4 rounded-xl bg-gray-900/80 border border-gray-800">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-bold text-white text-sm">Activity Recency Velocity</span>
                  <p className="text-gray-400 text-[11px]">High score boost for activity in the past 24 hours</p>
                </div>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 font-bold rounded-lg border border-indigo-500/30 text-sm">
                  {weights.activityRecencyWeight}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={weights.activityRecencyWeight}
                onChange={(e) => handleChange('activityRecencyWeight', Number(e.target.value))}
                className="w-full accent-indigo-500 bg-gray-800 rounded-lg h-2"
              />
            </div>

          </div>
        </div>

        {/* Live Distribution Impact Box */}
        <div className="glass-panel p-6 rounded-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Score Distribution Summary</h3>

            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-300">High-Intent Leads (&gt;85 Score)</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold text-white">{highScoringCount} Leads</div>
              <p className="text-[11px] text-emerald-400/80">Auto-assigned to Senior Account Executives</p>
            </div>

            <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/60 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-indigo-300">Warm Nurture Leads (70 - 84 Score)</span>
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-extrabold text-white">{warmLeadsCount} Leads</div>
              <p className="text-[11px] text-indigo-400/80">Enrolled in automated email cadences</p>
            </div>
          </div>

          {/* Real-time score list snippet */}
          <div className="space-y-2 border-t border-gray-800 pt-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Live Recalculated Preview</span>
            <div className="space-y-2">
              {leads.slice(0, 3).map(l => (
                <div key={l.id} className="p-2.5 rounded-lg bg-gray-900 text-xs flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">{l.name}</div>
                    <div className="text-[10px] text-gray-400">{l.company}</div>
                  </div>
                  <div className="px-2 py-0.5 rounded font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {l.score} pts
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
