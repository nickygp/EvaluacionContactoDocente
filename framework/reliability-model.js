/**
 * Modelo Matemático de Predicción de Confiabilidad
 */

class ReliabilityModel {
  // Modelo Logarítmico de Crecimiento de Confiabilidad (Inspirado en Musa)
  // Ecuación base de fallas acumuladas: μ(t) = β0 * ln(1 + β1 * t)
  calculateLogarithmicGrowth(timeUnits, beta0, beta1) {
    const projections = [];
    for (let t = 0; t <= timeUnits; t++) {
      const expectedFailures = beta0 * Math.log(1 + beta1 * t);
      projections.push({
        timeUnit: t,
        expectedFailures: parseFloat(expectedFailures.toFixed(2))
      });
    }
    return projections;
  }

  // Enfoque Estocástico Básico: Estima la probabilidad de falla en la siguiente hora
  estimateCurrentReliability(totalTests, failuresFound) {
    if (totalTests === 0) return 1.0;
    const failureIntensity = failuresFound / totalTests;
    // Confiabilidad operacional R(t) = e^(-λ * t) para t=1
    const reliability = Math.exp(-failureIntensity * 1);
    return parseFloat(reliability.toFixed(4));
  }
}

module.exports = new ReliabilityModel();