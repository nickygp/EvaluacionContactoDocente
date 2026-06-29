/**
 * Analizador Estructural de Métricas de Calidad de Pruebas
 */

class MetricsAnalyzer {
  constructor() {
    this.records = {};
  }

  startTracking(testName) {
    this.records[testName] = {
      start: performance.now(),
      end: null,
      duration: 0,
      executions: [],
      flakyDetected: false
    };
  }

  endTracking(testName, status) {
    if (!this.records[testName]) return;
    this.records[testName].end = performance.now();
    this.records[testName].duration = this.records[testName].end - this.records[testName].start;
    this.records[testName].executions.push(status);
  }

  // Evalúa si una prueba cambió de estado bajo las mismas condiciones (Flaky test)
  evaluateFlakiness(testName, executionHistory) {
    if (!executionHistory || executionHistory.length < 2) return false;
    const firstStatus = executionHistory[0];
    const isFlaky = executionHistory.some(status => status !== firstStatus);
    if (this.records[testName]) {
      this.records[testName].flakyDetected = isFlaky;
    }
    return isFlaky;
  }

  // Calcula una aproximación de la complejidad ciclomática basada en estructuras lógicas
  calculateCyclomaticComplexity(fnCodeString) {
    if (typeof fnCodeString !== 'string') return 1;
    // Cuenta puntos de decisión estructurales: if, while, for, &&, ||, catch
    const matches = fnCodeString.match(/(if|while|for|&&|\|\||catch)\b/g);
    const decisionPoints = matches ? matches.length : 0;
    return decisionPoints + 1; // Fórmula estándar: V(G) = P + 1
  }

  generateReport() {
    const report = [];
    for (const [name, data] of Object.entries(this.records)) {
      report.push({
        test: name,
        executionTimeMs: data.duration.toFixed(4),
        isFlaky: data.flakyDetected,
        statusHistory: data.executions
      });
    }
    return report;
  }
}

module.exports = new MetricsAnalyzer();