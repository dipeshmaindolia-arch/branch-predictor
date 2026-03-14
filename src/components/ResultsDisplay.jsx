import { CheckCircle2, AlertTriangle, XCircle, ChevronRight, TrendingUp } from 'lucide-react';
import './ResultsDisplay.css';

const ChanceBadge = ({ chance }) => {
  if (chance === 'High Chance') {
    return (
      <span className="chance-badge high-chance">
        <CheckCircle2 size={14} />
        High Probability
      </span>
    );
  }
  if (chance === 'Medium Chance') {
    return (
      <span className="chance-badge med-chance">
        <AlertTriangle size={14} />
        Medium Probability
      </span>
    );
  }
  return (
    <span className="chance-badge low-chance">
      <XCircle size={14} />
      {chance}
    </span>
  );
};

const ResultsDisplay = ({ results, rankInfo }) => {
  if (!results) return null;

  if (results.length === 0) {
    return (
      <section className="results-section container animate-fade-in-up">
        <div className="no-results glass-panel">
          <h3>No predictions available</h3>
          <p>We couldn't generate predictions for these inputs. Please check your rank.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="results-section container animate-fade-in-up">
      <div className="results-header">
        <h2>Your Prediction Results</h2>
        <p>Based on CRL Rank: <strong>{rankInfo.rank}</strong> • Category: <strong>{rankInfo.category}</strong></p>
      </div>

      <div className="results-grid">
        {results.map((result, index) => {
          // Determine card style based on chance
          const cardClass = result.chance.includes('High') ? 'card-high' 
                          : result.chance.includes('Medium') ? 'card-med' 
                          : 'card-low';

          return (
            <div 
              key={result.branch} 
              className={`result-card glass-panel ${cardClass}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-header">
                <h3>{result.branch}</h3>
                <ChanceBadge chance={result.chance} />
              </div>
              
              <div className="card-body">
                <div className="stat-group">
                  <span className="stat-label">Projected 2026 Cutoff</span>
                  <span className="stat-value">{result.predictedCutoff.toLocaleString()}</span>
                  <span className="info-subtext" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    (Base 2022: {result.baseCutoff.toLocaleString()} + 12k Buffer)
                  </span>
                </div>
                
                <div className="probability-bar-container">
                  <div className="stat-label flex-between">
                    <span>Algorithm Probability</span>
                    <span>{result.probabilityScore}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div 
                      className="progress-bar-fill" 
                      style={{ width: `${result.probabilityScore}%` }}
                    />
                  </div>
                </div>

                {/* Regret Risk Indicator 🔥 */}
                <div className={`regret-risk-banner risk-${result.regretRisk.replace(/\s+/g, '-').toLowerCase()}`}>
                  <div className="risk-header">
                    <strong>🔥 Choice Risk: {result.regretRisk}</strong>
                  </div>
                  <p className="risk-reason">{result.regretReason}</p>
                </div>

              </div>
              
              <div className="card-footer">
                <span className="trend-indicator">
                  <TrendingUp size={14} /> Similar to 2023 Trends
                </span>
                <button className="icon-btn" aria-label="View branch details">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ResultsDisplay;
