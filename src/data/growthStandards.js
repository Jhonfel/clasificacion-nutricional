// Datos de referencia OMS para niños de 2-5 años
// Basados en los estándares de crecimiento infantil de la OMS

// Peso para la Talla (P/T) - Valores de referencia por sexo
// Formato: { talla: { mediana, sd } }
export const weightForHeight = {
  male: {
    65: { median: 7.4, sd: 0.8 },
    70: { median: 8.6, sd: 0.9 },
    75: { median: 9.6, sd: 1.0 },
    80: { median: 10.6, sd: 1.1 },
    85: { median: 11.7, sd: 1.2 },
    90: { median: 12.8, sd: 1.3 },
    95: { median: 14.1, sd: 1.4 },
    100: { median: 15.4, sd: 1.5 },
    105: { median: 17.0, sd: 1.7 },
    110: { median: 18.8, sd: 1.9 },
    115: { median: 20.8, sd: 2.2 },
    120: { median: 23.0, sd: 2.5 },
  },
  female: {
    65: { median: 7.2, sd: 0.8 },
    70: { median: 8.4, sd: 0.9 },
    75: { median: 9.4, sd: 1.0 },
    80: { median: 10.4, sd: 1.1 },
    85: { median: 11.5, sd: 1.2 },
    90: { median: 12.6, sd: 1.3 },
    95: { median: 13.9, sd: 1.5 },
    100: { median: 15.3, sd: 1.6 },
    105: { median: 16.9, sd: 1.8 },
    110: { median: 18.8, sd: 2.0 },
    115: { median: 20.9, sd: 2.3 },
    120: { median: 23.3, sd: 2.6 },
  }
};

// Talla para la Edad (T/E) - Valores de referencia por sexo y edad en meses
export const heightForAge = {
  male: {
    24: { median: 87.8, sd: 3.5 },
    30: { median: 92.4, sd: 3.7 },
    36: { median: 96.1, sd: 3.9 },
    42: { median: 99.9, sd: 4.1 },
    48: { median: 103.3, sd: 4.3 },
    54: { median: 106.7, sd: 4.5 },
    60: { median: 110.0, sd: 4.7 },
  },
  female: {
    24: { median: 86.4, sd: 3.5 },
    30: { median: 91.2, sd: 3.7 },
    36: { median: 95.1, sd: 3.9 },
    42: { median: 98.9, sd: 4.1 },
    48: { median: 102.7, sd: 4.3 },
    54: { median: 106.2, sd: 4.5 },
    60: { median: 109.4, sd: 4.7 },
  }
};

// IMC para la Edad (IMC/E) - Valores de referencia por sexo y edad en meses
export const bmiForAge = {
  male: {
    24: { median: 16.5, sd: 1.3 },
    30: { median: 16.0, sd: 1.3 },
    36: { median: 15.7, sd: 1.2 },
    42: { median: 15.5, sd: 1.2 },
    48: { median: 15.4, sd: 1.2 },
    54: { median: 15.3, sd: 1.3 },
    60: { median: 15.3, sd: 1.3 },
  },
  female: {
    24: { median: 16.3, sd: 1.4 },
    30: { median: 15.8, sd: 1.3 },
    36: { median: 15.5, sd: 1.3 },
    42: { median: 15.3, sd: 1.3 },
    48: { median: 15.2, sd: 1.3 },
    54: { median: 15.2, sd: 1.4 },
    60: { median: 15.2, sd: 1.4 },
  }
};

// Peso para la Edad (P/E) - Valores de referencia por sexo y edad en meses
export const weightForAge = {
  male: {
    24: { median: 12.2, sd: 1.5 },
    30: { median: 13.3, sd: 1.6 },
    36: { median: 14.3, sd: 1.8 },
    42: { median: 15.3, sd: 1.9 },
    48: { median: 16.3, sd: 2.1 },
    54: { median: 17.3, sd: 2.2 },
    60: { median: 18.3, sd: 2.4 },
  },
  female: {
    24: { median: 11.5, sd: 1.5 },
    30: { median: 12.7, sd: 1.6 },
    36: { median: 13.9, sd: 1.8 },
    42: { median: 15.0, sd: 1.9 },
    48: { median: 16.1, sd: 2.1 },
    54: { median: 17.2, sd: 2.3 },
    60: { median: 18.2, sd: 2.5 },
  }
};

// Clasificaciones nutricionales según desviación estándar
export const classifications = {
  severeMalnutrition: { min: -Infinity, max: -3, label: 'Desnutrición Severa', color: '#dc2626' },
  moderateMalnutrition: { min: -3, max: -2, label: 'Desnutrición Moderada', color: '#ea580c' },
  malnutritionRisk: { min: -2, max: -1, label: 'Riesgo de Desnutrición', color: '#f59e0b' },
  normal: { min: -1, max: 1, label: 'Normal', color: '#22c55e' },
  overweightRisk: { min: 1, max: 2, label: 'Riesgo de Sobrepeso', color: '#f59e0b' },
  overweight: { min: 2, max: 3, label: 'Sobrepeso', color: '#ea580c' },
  obesity: { min: 3, max: Infinity, label: 'Obesidad', color: '#dc2626' },
};

export const getClassification = (zScore) => {
  if (zScore < -3) return classifications.severeMalnutrition;
  if (zScore < -2) return classifications.moderateMalnutrition;
  if (zScore < -1) return classifications.malnutritionRisk;
  if (zScore <= 1) return classifications.normal;
  if (zScore <= 2) return classifications.overweightRisk;
  if (zScore <= 3) return classifications.overweight;
  return classifications.obesity;
};
