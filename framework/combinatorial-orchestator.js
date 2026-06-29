/**
 * Orquestador Combinatorio Inteligente y Priorización por Riesgo
 */

class CombinatorialOrchestrator {
  constructor() {
    this.factors = {};
  }

  defineFactor(name, options, riskWeight = 1) {
    this.factors[name] = { options, weight: riskWeight };
  }

  // Genera un set de pruebas priorizadas combinando factores críticos
  generatePrioritizedSuite() {
    const keys = Object.keys(this.factors);
    if (keys.length === 0) return [];

    let combinations = [{}];
    
    // Algoritmo de expansión de combinaciones base
    for (const key of keys) {
      const nextCombinations = [];
      for (const comb of combinations) {
        for (const option of this.factors[key].options) {
          nextCombinations.push({ ...comb, [key]: option });
        }
      }
      combinations = nextCombinations;
    }

    // Evaluación analítica del nivel de riesgo del caso de prueba
    return combinations.map((caseData, index) => {
      let riskScore = 0;
      
      // Reglas de negocio para calcular el riesgo (simulando aprendizaje previo)
      Object.entries(caseData).forEach(([factor, val]) => {
        const baseWeight = this.factors[factor].weight;
        // Penaliza opciones críticas (ej. valores nulos, vacíos o extremos)
        const valValue = (val === null || val === '' || val === 0) ? 3 : 1;
        riskScore += baseWeight * valValue;
      });

      return {
        id: index + 1,
        testCase: caseData,
        calculatedRisk: riskScore
      };
    }).sort((a, b) => b.calculatedRisk - a.calculatedRisk); // Prioriza: Mayor riesgo primero
  }
}

module.exports = new CombinatorialOrchestrator();