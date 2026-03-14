import { Moon, Sun, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ theme, toggleTheme }) => {
  return (
    <header className="header glass-panel">
      <div className="header-content container">
        <div className="logo-section">
          <BookOpen className="logo-icon" size={28} />
          <span className="logo-text">
            Pantnagar<span className="logo-highlight">Predict</span>
          </span>
        </div>
        
        <nav className="header-nav">
          <Link to="/" className="nav-link">Predictor</Link>
          <a href="/#cutoffs" className="nav-link">Cutoffs</a>
          <Link to="/creator" className="nav-link highlight-nav">Mentorship</Link>
          <button 
            onClick={toggleTheme} 
            className="theme-toggle"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
