import { useState } from 'react';
import Scene3D from './components/Scene3D';
import DataForm from './components/DataForm';
import ResultsPanel from './components/ResultsPanel';
import { calculateNutritionIndicators } from './services/nutritionCalculator';
import './App.css';

function App() {
  const [childData, setChildData] = useState(null);
  const [results, setResults] = useState(null);

  const handleSubmit = (data) => {
    setChildData(data);
    const calculatedResults = calculateNutritionIndicators(data);
    setResults(calculatedResults);
  };

  const handleClear = () => {
    setChildData(null);
    setResults(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          <h1>Clasificacion Nutricional Infantil</h1>
        </div>
        <p className="subtitle">Evaluacion antropometrica para ninos de 2-5 anos</p>
      </header>

      <main className="app-main">
        <aside className="sidebar left-sidebar">
          <DataForm onSubmit={handleSubmit} onClear={handleClear} />
        </aside>

        <section className="scene-wrapper">
          <Scene3D childData={childData} results={results} />
        </section>

        <aside className="sidebar right-sidebar">
          <ResultsPanel results={results} childData={childData} />
        </aside>
      </main>

      <footer className="app-footer">
        <p>Basado en los estandares de crecimiento de la OMS</p>
      </footer>
    </div>
  );
}

export default App;
