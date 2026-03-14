import { useState } from 'react';
import { Search, ChevronDown, Award } from 'lucide-react';
import './PredictionForm.css';

const CATEGORIES = [
  { id: 'General', label: 'General / Open' },
  { id: 'OBC', label: 'Other Backward Classes (OBC-NCL)' },
  { id: 'EWS', label: 'Economically Weaker Section (EWS)' },
  { id: 'SC', label: 'Scheduled Caste (SC)' },
  { id: 'ST', label: 'Scheduled Tribe (ST)' }
];

const DOMICILES = [
  { id: 'HS', label: 'Home State (Uttarakhand)' },
  { id: 'OS', label: 'Other State' }
];

const PredictionForm = ({ onPredict, isLoading }) => {
  const [rank, setRank] = useState('');
  const [category, setCategory] = useState('General');
  const [domicile, setDomicile] = useState('HS');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!rank || rank <= 0 || isNaN(rank)) {
      setError('Please enter a valid JEE Main Rank.');
      return;
    }
    
    onPredict({
      rank: parseInt(rank, 10),
      category,
      domicile
    });
  };

  return (
    <section id="predictor" className="prediction-section">
      <div className="form-container glass-panel">
        <div className="form-header">
          <div className="icon-wrapper">
            <Award size={24} className="form-icon" />
          </div>
          <h2>Enter Your Details</h2>
          <p>Get personalized branch predictions instantly</p>
        </div>

        <form onSubmit={handleSubmit} className="prediction-form">
          <div className="form-group">
            <label htmlFor="rank">JEE Main CRL Rank</label>
            <div className="input-wrapper">
              <input
                id="rank"
                type="number"
                placeholder="e.g. 45000"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                className={error ? 'input-error' : ''}
              />
            </div>
            {error && <span className="error-text">{error}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <div className="select-wrapper">
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="select-icon" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="domicile">Domicile</label>
              <div className="select-wrapper">
                <select
                  id="domicile"
                  value={domicile}
                  onChange={(e) => setDomicile(e.target.value)}
                >
                  {DOMICILES.map(dom => (
                    <option key={dom.id} value={dom.id}>{dom.label}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="select-icon" />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className={`btn btn-primary submit-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? 'Analyzing...' : 'Predict Branch'}
            {!isLoading && <Search size={18} className="btn-icon" />}
          </button>
        </form>
      </div>
    </section>
  );
};

export default PredictionForm;
