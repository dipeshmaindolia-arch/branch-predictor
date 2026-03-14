import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
// HMR Trigger
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CreatorPage from './pages/CreatorPage';

// Scroll to top helper on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function AppContent() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Apply theme initial load and on change
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <div className="layout-wrapper">
      <ScrollToTop />
      <Header theme={theme} toggleTheme={toggleTheme} />
      
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/creator" element={<CreatorPage />} />
        </Routes>
      </main>

      <footer className="glass-panel" style={{ marginTop: '4rem', padding: '2rem 1.5rem', textAlign: 'center', borderBottom: 'none', borderLeft: 'none', borderRight: 'none', borderRadius: '0' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '800px', margin: '0 auto' }}>
          <strong>Disclaimer:</strong> These predictions are estimates based on historical data and trend adjustments. Actual counseling cutoffs may vary depending on seat matrix, number of applicants, and counseling policies.
        </p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '1rem' }}>
          &copy; {new Date().getFullYear()} PantnagarPredict. For educational purposes only.
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
