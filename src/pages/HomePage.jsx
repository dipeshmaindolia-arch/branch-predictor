import { useState } from 'react';
import Hero from '../components/Hero';
import PredictionForm from '../components/PredictionForm';
import ResultsDisplay from '../components/ResultsDisplay';
import CutoffInsights from '../components/CutoffInsights';
import CollegeInfo from '../components/CollegeInfo';
import { predictBranches } from '../utils/predictionLogic';

const HomePage = () => {
  const [predictionState, setPredictionState] = useState({
    isLoading: false,
    results: null,
    rankInfo: null
  });

  const handlePredict = async ({ rank, category, domicile }) => {
    setPredictionState(prev => ({ ...prev, isLoading: true }));
    
    try {
      // Small artificial delay to show the nice loading state and simulate processing
      const results = await predictBranches(rank, category, domicile);
      setPredictionState({
        isLoading: false,
        results,
        rankInfo: { rank: rank.toLocaleString(), category, domicile }
      });

      // Smooth scroll to results
      setTimeout(() => {
        const resultsElement = document.querySelector('.results-section');
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      
    } catch (error) {
      console.error("Prediction failed", error);
      setPredictionState(prev => ({ ...prev, isLoading: false }));
    }
  };

  return (
    <>
      <Hero />
      
      <PredictionForm 
        onPredict={handlePredict} 
        isLoading={predictionState.isLoading} 
      />
      
      {predictionState.results && (
        <ResultsDisplay 
          results={predictionState.results} 
          rankInfo={predictionState.rankInfo} 
        />
      )}
      
      <CutoffInsights />
      
      <CollegeInfo />
    </>
  );
};

export default HomePage;
