import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Filter } from 'lucide-react';
import { cutoffData } from '../utils/predictionLogic';
import './CutoffInsights.css';

// Transform our mock data into chart format for a specific branch
// Base data is 2022, we generate 2023, 2024, 2025 predictions (+3000 per year)
const generateChartData = (branchName) => {
  const branchData = cutoffData[branchName];
  if (!branchData) return [];
  
  const bufferPerYear = 3000;

  return [
    { year: '2022 (Actual)', 
      General: branchData.General.HS, 
      OBC: branchData.OBC.HS,
      SC: branchData.SC.HS
    },
    { year: '2023 (Est)', 
      General: branchData.General.HS + (bufferPerYear * 1), 
      OBC: branchData.OBC.HS + (bufferPerYear * 1),
      SC: branchData.SC.HS + (bufferPerYear * 1)
    },
    { year: '2024 (Est)', 
      General: branchData.General.HS + (bufferPerYear * 2), 
      OBC: branchData.OBC.HS + (bufferPerYear * 2),
      SC: branchData.SC.HS + (bufferPerYear * 2)
    },
    { year: '2025 (Est)', 
      General: branchData.General.HS + (bufferPerYear * 3), 
      OBC: branchData.OBC.HS + (bufferPerYear * 3),
      SC: branchData.SC.HS + (bufferPerYear * 3)
    }
  ];
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip glass-panel-sm">
        <p className="tooltip-label">{`Year: ${label}`}</p>
        <div className="tooltip-content">
          {payload.map((entry, index) => (
            <div key={`item-${index}`} item className="tooltip-item">
              <span className="tooltip-color" style={{ backgroundColor: entry.color }} />
              <span className="tooltip-name">{entry.name}:</span>
              <span className="tooltip-value">{entry.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const CutoffInsights = () => {
  const [selectedBranch, setSelectedBranch] = useState('Computer Engineering');
  
  const chartData = useMemo(() => generateChartData(selectedBranch), [selectedBranch]);
  
  const branches = Object.keys(cutoffData);

  return (
    <section id="cutoffs" className="insights-section container padding-y-lg">
      <div className="section-header text-center animate-fade-in-up">
        <h2>Opening & Closing Ranks</h2>
        <p>Explore historical cutoff trends at GBPUAT</p>
      </div>
      
      <div className="insights-grid">
        {/* Left Side: Table View */}
        <div className="insights-table-container glass-panel animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="panel-header flex-between">
            <h3>2022 Cutoff Reference (Base Data)</h3>
            <div className="select-wrapper select-wrapper-sm">
              <Filter size={14} className="select-icon-left" />
              <select 
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="table-filter"
              >
                {branches.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="table-responsive">
            <table className="cutoff-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th className="text-right">Closing Rank (HS)</th>
                  <th className="text-right">Closing Rank (OS)</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(cutoffData[selectedBranch]).map(([category, ranks]) => (
                  <tr key={category}>
                    <td><span className="category-badge">{category}</span></td>
                    <td className="text-right font-mono">{ranks.HS.toLocaleString()}</td>
                    <td className="text-right font-mono">{ranks.OS.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Graph View */}
        <div className="insights-graph-container glass-panel animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="panel-header">
            <h3>{selectedBranch} Trends (HS)</h3>
            <p className="subtitle-sm">Historical & projected closing ranks (2022-2025)</p>
          </div>
          
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--surface-border)" />
                <XAxis 
                  dataKey="year" 
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                  axisLine={{ stroke: 'var(--surface-border)' }}
                  tickLine={false}
                />
                <YAxis 
                  tickFormatter={(value) => `${value / 1000}k`}
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line 
                  type="monotone" 
                  dataKey="General" 
                  stroke="var(--pantnagar-primary)" 
                  strokeWidth={3}
                  activeDot={{ r: 8, fill: 'var(--pantnagar-primary)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="OBC" 
                  stroke="var(--status-med-text)" 
                  strokeWidth={2} 
                />
                <Line 
                  type="monotone" 
                  dataKey="SC" 
                  stroke="var(--status-low-text)" 
                  strokeWidth={2} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CutoffInsights;
