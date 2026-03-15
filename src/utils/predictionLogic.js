export const cutoffData = {
  'Computer Engineering': {
    General: { HS: 65000, OS: 65000 },
    EWS: { HS: 65037, OS: 65037 },
    OBC: { HS: 75000, OS: 75000 },
    SC: { HS: 192381, OS: 192381 },
    ST: { HS: 291455, OS: 291455 }
  },
  'Information Technology': {
    General: { HS: 80000, OS: 80000 },
    EWS: { HS: 95000, OS: 95000 },
    OBC: { HS: 115000, OS: 115000 },
    SC: { HS: 251174, OS: 251174 },
    ST: { HS: 274624, OS: 274624 }
  },
  'Electronics & Communication': {
    General: { HS: 112561, OS: 112561 },
    EWS: { HS: 125000, OS: 125000 },
    OBC: { HS: 148637, OS: 148637 },
    SC: { HS: 359883, OS: 359883 },
    ST: { HS: 362082, OS: 362082 }
  },
  'Electrical Engineering': {
    General: { HS: 155000, OS: 155000 },
    EWS: { HS: 175000, OS: 175000 },
    OBC: { HS: 205548, OS: 205548 },
    SC: { HS: 323272, OS: 323272 },
    ST: { HS: 585285, OS: 585285 }
  },
  'Mechanical Engineering': {
    General: { HS: 210000, OS: 210000 },
    EWS: { HS: 230000, OS: 230000 },
    OBC: { HS: 265000, OS: 265000 },
    SC: { HS: 360652, OS: 360652 },
    ST: { HS: 450589, OS: 450589 }
  },
  'Civil Engineering': {
    General: { HS: 387333, OS: 387333 },
    EWS: { HS: 421035, OS: 421035 },
    OBC: { HS: 442536, OS: 442536 },
    SC: { HS: 532437, OS: 532437 },
    ST: { HS: 550000, OS: 550000 }
  },
  'Agricultural Engineering': {
    General: { HS: 391097, OS: 391097 },
    EWS: { HS: 433820, OS: 433820 },
    OBC: { HS: 545361, OS: 545361 },
    SC: { HS: 795418, OS: 795418 },
    ST: { HS: 850000, OS: 850000 }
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
  console.log('Starting prediction for:', { rank, category, domicile });
  
  return new Promise((resolve) => {
    // Artificial delay to show the nice loading state and simulate processing
    setTimeout(() => {
      const results = [];
      
      if (!rank || isNaN(rank) || rank <= 0) {
        console.warn('Invalid rank provided to prediction logic:', rank);
        resolve([]);
        return;
      }

      const RANK_BUFFER_PER_YEAR = 3000;
      const YEARS_AFTER_2022 = 4; // Target 2026
      const TOTAL_RANK_BUFFER = RANK_BUFFER_PER_YEAR * YEARS_AFTER_2022; // +12000

      Object.entries(cutoffData).forEach(([branch, categories]) => {
        const branchCutoffResult = categories[category];
        if (!branchCutoffResult) {
          console.log(`Skipping branch ${branch}: No data for category ${category}`);
          return;
        }
        
        const baseCutoff = branchCutoffResult[domicile] || branchCutoffResult['HS'];
        
        // Apply buffer formula 
        const predictedCutoff = baseCutoff + TOTAL_RANK_BUFFER;
        
        // Classification logic based on predicted cutoff
        let chance = 'Low Chance';
        let probabilityScore = 0;

        if (rank <= predictedCutoff) {
          chance = 'High Chance';
          probabilityScore = 95 - (rank / predictedCutoff) * 15; 
        } else if (rank <= predictedCutoff + 10000) {
          chance = 'Medium Chance';
          probabilityScore = 75 - ((rank - predictedCutoff) / 10000) * 30;
        } else if (rank <= predictedCutoff + 25000) {
          chance = 'Low Chance';
          probabilityScore = 45 - ((rank - (predictedCutoff + 10000)) / 15000) * 30;
        } else {
          chance = 'Very Low Chance';
          probabilityScore = Math.max(5, 15 - ((rank - (predictedCutoff + 25000)) / predictedCutoff) * 10);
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

      console.log(`Prediction complete. Found ${results.length} matching branches.`);
      results.sort((a, b) => b.probabilityScore - a.probabilityScore);
      resolve(results);
    }, 800);
  });
};
