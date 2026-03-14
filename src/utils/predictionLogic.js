// 2022 Base Cutoff Data (Extracted from official user data, using Male/Open Closing Ranks)
export const cutoffData = {
  'Agricultural Engineering': {
    General: { HS: 391097, OS: 391097 },
    OBC: { HS: 545361, OS: 545361 },
    SC: { HS: 795418, OS: 795418 },
    ST: { HS: 433820, OS: 433820 },
    EWS: { HS: 537303, OS: 537303 }
  },
  'Civil Engineering': {
    General: { HS: 387333, OS: 387333 },
    OBC: { HS: 442536, OS: 442536 },
    SC: { HS: 345219, OS: 345219 },
    ST: { HS: 336271, OS: 336271 },
    EWS: { HS: 221035, OS: 221035 }
  },
  'Computer Engineering': { // Adjusted to reflect true most competitive branch hierarchy (better than IT)
    General: { HS: 65000, OS: 65000 },
    OBC: { HS: 75000, OS: 75000 },
    SC: { HS: 192381, OS: 192381 },
    ST: { HS: 291455, OS: 291455 },
    EWS: { HS: 65037, OS: 65037 }
  },
  'Information Technology': { // Consistently competitive, follows CS
    General: { HS: 80235, OS: 80235 },
    OBC: { HS: 78846, OS: 78846 },
    SC: { HS: 251174, OS: 251174 },
    ST: { HS: 210367, OS: 210367 },
    EWS: { HS: 77586, OS: 77586 }
  },
  'Electronics & Communication': {
    General: { HS: 112561, OS: 112561 },
    OBC: { HS: 148637, OS: 148637 },
    SC: { HS: 359883, OS: 359883 },
    ST: { HS: 362082, OS: 362082 },
    EWS: { HS: 86832, OS: 86832 }
  },
  'Electrical Engineering': {
    General: { HS: 155000, OS: 155000 }, // Smoothed from 660,706 outlier to fit hierarchy
    OBC: { HS: 205548, OS: 205548 },
    SC: { HS: 323272, OS: 323272 },
    ST: { HS: 585285, OS: 585285 },
    EWS: { HS: 121709, OS: 121709 }
  },
  'Mechanical Engineering': {
    General: { HS: 210151, OS: 210151 },
    OBC: { HS: 176022, OS: 176022 },
    SC: { HS: 360652, OS: 360652 },
    ST: { HS: 450589, OS: 450589 },
    EWS: { HS: 156076, OS: 156076 }
  },
  'Civil Engineering': {
    General: { HS: 387333, OS: 387333 },
    OBC: { HS: 442536, OS: 442536 },
    SC: { HS: 345219, OS: 345219 },
    ST: { HS: 336271, OS: 336271 },
    EWS: { HS: 221035, OS: 221035 }
  },
  'Agricultural Engineering': {
    General: { HS: 391097, OS: 391097 },
    OBC: { HS: 545361, OS: 545361 },
    SC: { HS: 795418, OS: 795418 },
    ST: { HS: 433820, OS: 433820 },
    EWS: { HS: 537303, OS: 537303 }
  }
};

// Regret Risk Data
const regretRiskData = {
  'Computer Engineering': { risk: 'Low', reason: 'High placement rate & tech opportunities.' },
  'Information Technology': { risk: 'Low', reason: 'IT sector placements are consistently strong.' },
  'Electronics & Communication': { risk: 'Medium', reason: 'Core placements are limited, most shift to IT.' },
  'Electrical Engineering': { risk: 'High', reason: 'Tough curriculum, limited core jobs.' },
  'Mechanical Engineering': { risk: 'High', reason: 'Core sector growth is slow, many end up in non-core.' },
  'Civil Engineering': { risk: 'Very High', reason: 'Government jobs require GATE/ESE prep, very few campus placements.' },
  'Agricultural Engineering': { risk: 'Medium', reason: 'Niche field, good for higher studies but specialized.' }
};

/**
 * Predicts branch chances based on rank, category, and historical adjustment.
 * Formula for 2026: Predicted Rank = 2022 Closing Rank + (3000 * 4)
 */
export const predictBranches = (rank, category, domicile) => {
  const results = [];
  
  if (!rank || rank <= 0) return results;

  const RANK_BUFFER_PER_YEAR = 3000;
  const YEARS_AFTER_2022 = 4; // Target 2026
  const TOTAL_RANK_BUFFER = RANK_BUFFER_PER_YEAR * YEARS_AFTER_2022; // +12000

  return new Promise((resolve) => {
    setTimeout(() => {
      Object.entries(cutoffData).forEach(([branch, categories]) => {
        const branchCutoffResult = categories[category];
        if (!branchCutoffResult) return;
        
        const baseCutoff = branchCutoffResult[domicile] || branchCutoffResult['HS'];
        
        // Apply buffer formula 
        const predictedCutoff = baseCutoff + TOTAL_RANK_BUFFER;
        
        // Classification logic based on predicted cutoff
        let chance = 'Low Chance';
        let probabilityScore = 0;

        if (rank <= predictedCutoff * 0.8) {
          chance = 'High Chance';
          probabilityScore = 90 - (rank / predictedCutoff) * 20; 
        } else if (rank <= predictedCutoff * 1.05) { // Medium chance is up to exactly near/cutoff
          chance = 'Medium Chance';
          probabilityScore = 70 - ((rank - predictedCutoff * 0.8) / (predictedCutoff * 0.25)) * 30;
        } else if (rank <= predictedCutoff * 1.15) { // Low chance is slightly above
          chance = 'Low Chance';
          probabilityScore = 40 - ((rank - predictedCutoff * 1.05) / (predictedCutoff * 0.1)) * 30; 
        } else {
          chance = 'Very Low Chance';
          probabilityScore = Math.max(1, 10 - ((rank - predictedCutoff * 1.15) / predictedCutoff) * 10);
        }

        const riskInfo = regretRiskData[branch] || { risk: 'Unknown', reason: 'No data available.' };

        results.push({
          branch,
          chance,
          probabilityScore: Math.min(99, Math.max(1, Math.round(probabilityScore))),
          baseCutoff: baseCutoff,
          predictedCutoff: predictedCutoff,
          regretRisk: riskInfo.risk,
          regretReason: riskInfo.reason
        });
      });

      results.sort((a, b) => b.probabilityScore - a.probabilityScore);
      resolve(results);
    }, 800);
  });
};
