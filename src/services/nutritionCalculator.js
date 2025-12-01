import {
  weightForHeight,
  heightForAge,
  bmiForAge,
  weightForAge,
  getClassification
} from '../data/growthStandards';

// Interpolar valores para obtener referencia más precisa
const interpolate = (data, value) => {
  const keys = Object.keys(data).map(Number).sort((a, b) => a - b);

  if (value <= keys[0]) return data[keys[0]];
  if (value >= keys[keys.length - 1]) return data[keys[keys.length - 1]];

  let lower = keys[0];
  let upper = keys[keys.length - 1];

  for (let i = 0; i < keys.length - 1; i++) {
    if (value >= keys[i] && value <= keys[i + 1]) {
      lower = keys[i];
      upper = keys[i + 1];
      break;
    }
  }

  const ratio = (value - lower) / (upper - lower);
  const lowerData = data[lower];
  const upperData = data[upper];

  return {
    median: lowerData.median + ratio * (upperData.median - lowerData.median),
    sd: lowerData.sd + ratio * (upperData.sd - lowerData.sd)
  };
};

// Calcular Z-Score
const calculateZScore = (value, median, sd) => {
  return (value - median) / sd;
};

// Calcular IMC
const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
};

// Calcular todos los indicadores nutricionales
export const calculateNutritionIndicators = (data) => {
  const { weight, height, ageMonths, sex } = data;

  // Validar datos
  if (!weight || !height || !ageMonths || !sex) {
    return null;
  }

  const sexKey = sex === 'M' ? 'male' : 'female';
  const bmi = calculateBMI(weight, height);

  // Peso para Talla (P/T)
  const wtForHt = interpolate(weightForHeight[sexKey], height);
  const ptZScore = calculateZScore(weight, wtForHt.median, wtForHt.sd);
  const ptClassification = getClassification(ptZScore);

  // Talla para Edad (T/E)
  const htForAge = interpolate(heightForAge[sexKey], ageMonths);
  const teZScore = calculateZScore(height, htForAge.median, htForAge.sd);
  const teClassification = getClassification(teZScore);

  // IMC para Edad (IMC/E)
  const bmiAge = interpolate(bmiForAge[sexKey], ageMonths);
  const imcZScore = calculateZScore(bmi, bmiAge.median, bmiAge.sd);
  const imcClassification = getClassification(imcZScore);

  // Peso para Edad (P/E)
  const wtForAge = interpolate(weightForAge[sexKey], ageMonths);
  const peZScore = calculateZScore(weight, wtForAge.median, wtForAge.sd);
  const peClassification = getClassification(peZScore);

  return {
    bmi: bmi.toFixed(2),
    indicators: {
      PT: {
        name: 'Peso/Talla',
        shortName: 'P/T',
        zScore: ptZScore.toFixed(2),
        classification: ptClassification,
        reference: { median: wtForHt.median.toFixed(1), sd: wtForHt.sd.toFixed(1) }
      },
      TE: {
        name: 'Talla/Edad',
        shortName: 'T/E',
        zScore: teZScore.toFixed(2),
        classification: teClassification,
        reference: { median: htForAge.median.toFixed(1), sd: htForAge.sd.toFixed(1) }
      },
      IMC: {
        name: 'IMC/Edad',
        shortName: 'IMC/E',
        zScore: imcZScore.toFixed(2),
        classification: imcClassification,
        reference: { median: bmiAge.median.toFixed(1), sd: bmiAge.sd.toFixed(1) }
      },
      PE: {
        name: 'Peso/Edad',
        shortName: 'P/E',
        zScore: peZScore.toFixed(2),
        classification: peClassification,
        reference: { median: wtForAge.median.toFixed(1), sd: wtForAge.sd.toFixed(1) }
      }
    }
  };
};

// Generar datos para curva de crecimiento
export const generateGrowthCurveData = (sex, indicator, ageRange = [24, 60]) => {
  const sexKey = sex === 'M' ? 'male' : 'female';
  let data;

  switch (indicator) {
    case 'TE':
      data = heightForAge[sexKey];
      break;
    case 'PE':
      data = weightForAge[sexKey];
      break;
    case 'IMC':
      data = bmiForAge[sexKey];
      break;
    default:
      data = heightForAge[sexKey];
  }

  const points = [];
  const ages = Object.keys(data).map(Number).filter(a => a >= ageRange[0] && a <= ageRange[1]);

  ages.forEach(age => {
    const ref = data[age];
    points.push({
      age,
      median: ref.median,
      minus1SD: ref.median - ref.sd,
      minus2SD: ref.median - 2 * ref.sd,
      minus3SD: ref.median - 3 * ref.sd,
      plus1SD: ref.median + ref.sd,
      plus2SD: ref.median + 2 * ref.sd,
      plus3SD: ref.median + 3 * ref.sd,
    });
  });

  return points;
};
