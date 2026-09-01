import type { Lead, ScoringWeights } from '../types/crm';

export function calculateLeadScore(lead: Lead, weights: ScoringWeights): number {
  // 1. Firmographic score based on company size (max 100)
  let firmographic = 50;
  if (lead.companySize === '5000+') firmographic = 100;
  else if (lead.companySize === '1000-5000') firmographic = 85;
  else if (lead.companySize === '201-1000') firmographic = 70;
  else if (lead.companySize === '51-200') firmographic = 55;

  // 2. Revenue score based on annual revenue
  let revenueScore = 40;
  if (lead.annualRevenue >= 250000000) revenueScore = 100;
  else if (lead.annualRevenue >= 100000000) revenueScore = 85;
  else if (lead.annualRevenue >= 50000000) revenueScore = 70;
  else if (lead.annualRevenue >= 20000000) revenueScore = 55;

  // 3. Decision Maker Title score
  let titleScore = 50;
  const titleLower = lead.title.toLowerCase();
  if (titleLower.includes('chief') || titleLower.includes('cio') || titleLower.includes('ceo') || titleLower.includes('vp')) {
    titleScore = 95;
  } else if (titleLower.includes('director') || titleLower.includes('head')) {
    titleScore = 80;
  } else if (titleLower.includes('manager') || titleLower.includes('lead')) {
    titleScore = 65;
  }

  // 4. Digital Intent Score (using engagement score)
  const intentScore = lead.engagementScore;

  // 5. Activity Recency score
  let recencyScore = 60;
  if (lead.lastActivity.includes('min') || lead.lastActivity.includes('hour')) recencyScore = 95;
  else if (lead.lastActivity.includes('1 day') || lead.lastActivity.includes('Yesterday')) recencyScore = 80;

  const totalWeight = weights.firmographicWeight + 
                      weights.budgetRevenueWeight + 
                      weights.decisionMakerTitleWeight + 
                      weights.digitalIntentWeight + 
                      weights.activityRecencyWeight;

  if (totalWeight === 0) return 50;

  const weightedSum = (firmographic * weights.firmographicWeight) +
                      (revenueScore * weights.budgetRevenueWeight) +
                      (titleScore * weights.decisionMakerTitleWeight) +
                      (intentScore * weights.digitalIntentWeight) +
                      (recencyScore * weights.activityRecencyWeight);

  const finalScore = Math.round(weightedSum / totalWeight);
  return Math.min(100, Math.max(0, finalScore));
}
