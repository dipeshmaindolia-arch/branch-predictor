import { ArrowRight, BarChart2 } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="badge animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <span className="badge-dot"></span>
          Updated for 2026 Counseling
        </div>
        
        <h1 className="hero-title animate-fade-in-up">
          Predict Your Branch at <br />
          <span className="text-gradient">Pantnagar University</span>
        </h1>
        
        <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Enter your JEE Main rank to estimate which engineering branch you may get at GBPUAT College of Technology based on previous year trends.
        </p>
        
        <div className="hero-actions animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <a href="#predictor" className="btn btn-primary">
            <span className="flex-center gap-sm">
              Predict Now <ArrowRight size={18} />
            </span>
          </a>
          <a href="#cutoffs" className="btn btn-secondary">
            View Cutoffs <BarChart2 size={18} className="btn-icon" />
          </a>
        </div>
      </div>
      
      {/* Decorative background blur elements */}
      <div className="blur-blob blob-1"></div>
      <div className="blur-blob blob-2"></div>
    </section>
  );
};

export default Hero;
