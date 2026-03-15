import { useState } from 'react';
import { ChevronDown, Hash, Users, Globe, ArrowRight, Award } from 'lucide-react';
import './PredictionForm.css';

// Updated CATEGORIES and DOMICILES structure as per the provided code edit
const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS']; // Simplified CATEGORIES
const DOMICILES = [
  { id: 'HS', label: 'Home State (Uttarakhand)' },
  { id: 'OS', label: 'Other State (OS)' }
];

const PredictionForm = ({ onPredict, isLoading }) => {
  const [formData, setFormData] = useState({
    rank: '',
    category: 'General',
    domicile: 'HS'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const rankVal = parseInt(formData.rank, 10);
    
    if (isNaN(rankVal) || rankVal <= 0) {
      alert("Please enter a valid CRL Rank.");
      return;
    }

    console.log('Form submitted with data:', { ...formData, rank: rankVal });
    onPredict({
      rank: rankVal,
      category: formData.category,
      domicile: formData.domicile
    });
  };

  return (
    <section id="predictor" className="prediction-section animate-fade-in-up">
      <div className="glass-panel form-container">
        <div className="form-header">
          <div className="icon-wrapper">
            <Award size={24} className="form-icon" />
          </div>
          <h2>Enter Your Details</h2>
          <p>Get personalized branch predictions instantly</p>
        </div>

        <form onSubmit={handleSubmit} className="prediction-form">
          <div className="form-group">
            <label htmlFor="rank">
              <Hash size={16} className="text-accent" />
              JEE Main CRL Rank
            </label>
            <div className="input-wrapper">
              <input
                type="number"
                id="rank"
                placeholder="e.g. 45000"
                value={formData.rank}
                onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">
                <Users size={16} />
                Category
              </label>
              <div className="select-wrapper">
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <ChevronDown className="select-icon" size={16} />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="domicile">
                <Globe size={16} />
                Domicile
              </label>
              <div className="select-wrapper">
                <select
                  id="domicile"
                  value={formData.domicile}
                  onChange={(e) => setFormData({ ...formData, domicile: e.target.value })}
                >
                  {DOMICILES.map(dom => (
                    <option key={dom.id} value={dom.id}>{dom.label}</option>
                  ))}
                </select>
                <ChevronDown className="select-icon" size={16} />
              </div>
            </div>
          </div>
          
          <button 
            type="submit" 
            className={`btn btn-primary submit-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="flex-center gap-sm">
                <div className="spinner" /> Analyzing...
              </span>
            ) : (
              <span className="flex-center gap-sm">
                Predict Branch <ArrowRight size={18} />
              </span>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default PredictionForm;
