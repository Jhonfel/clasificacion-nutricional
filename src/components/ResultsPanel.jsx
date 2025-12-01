function ResultsPanel({ results, childData }) {
  if (!results) {
    return (
      <div className="results-panel empty">
        <div className="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
          </svg>
          <p>Ingrese los datos del paciente para ver los resultados de la evaluacion nutricional</p>
        </div>
      </div>
    );
  }

  const { indicators } = results;

  return (
    <div className="results-panel">
      <h2>Resultados de Evaluacion</h2>

      {childData?.name && (
        <div className="patient-info">
          <span className="patient-name">{childData.name}</span>
          <span className="patient-details">
            {childData.weight} kg | {childData.height} cm | {Math.floor(childData.ageMonths / 12)}a {childData.ageMonths % 12}m
          </span>
        </div>
      )}

      <div className="bmi-display">
        <span className="bmi-label">IMC</span>
        <span className="bmi-value">{results.bmi}</span>
        <span className="bmi-unit">kg/m2</span>
      </div>

      <div className="indicators-grid">
        {Object.entries(indicators).map(([key, indicator]) => (
          <div
            key={key}
            className="indicator-card"
            style={{ '--indicator-color': indicator.classification.color }}
          >
            <div className="indicator-header">
              <span className="indicator-name">{indicator.shortName}</span>
              <span
                className="indicator-badge"
                style={{ backgroundColor: indicator.classification.color }}
              >
                {indicator.zScore > 0 ? '+' : ''}{indicator.zScore}
              </span>
            </div>
            <div className="indicator-classification">
              {indicator.classification.label}
            </div>
            <div className="indicator-reference">
              Ref: {indicator.reference.median} ± {indicator.reference.sd}
            </div>
            <div className="zscore-bar">
              <div className="zscore-track">
                <div className="zscore-zones">
                  <div className="zone severe-low"></div>
                  <div className="zone moderate-low"></div>
                  <div className="zone risk-low"></div>
                  <div className="zone normal"></div>
                  <div className="zone risk-high"></div>
                  <div className="zone moderate-high"></div>
                  <div className="zone severe-high"></div>
                </div>
                <div
                  className="zscore-marker"
                  style={{
                    left: `${Math.min(Math.max((parseFloat(indicator.zScore) + 4) / 8 * 100, 0), 100)}%`,
                    backgroundColor: indicator.classification.color
                  }}
                ></div>
              </div>
              <div className="zscore-labels">
                <span>-4</span>
                <span>-2</span>
                <span>0</span>
                <span>+2</span>
                <span>+4</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="legend">
        <h3>Interpretacion</h3>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#dc2626' }}></span>
            <span>&lt; -3 DE: Desnutricion Severa</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#ea580c' }}></span>
            <span>-3 a -2 DE: Desnutricion Moderada</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#f59e0b' }}></span>
            <span>-2 a -1 DE: Riesgo</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#22c55e' }}></span>
            <span>-1 a +1 DE: Normal</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#f59e0b' }}></span>
            <span>+1 a +2 DE: Riesgo Sobrepeso</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#ea580c' }}></span>
            <span>+2 a +3 DE: Sobrepeso</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#dc2626' }}></span>
            <span>&gt; +3 DE: Obesidad</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultsPanel;
