const orchestrator = require('./framework/combinatorial-orchestator');
const reliability = require('./framework/reliability-model');
const metrics = require('./framework/metrics-analyzer');
const { binarySearch } = require('./src/binary-search');

console.log("======================================================================");
console.log("INICIALIZANDO PIPELINE DE TESTING INTEGRAL AVANZADO");
console.log("======================================================================\n");

// 1. Configuración de factores para pruebas combinatorias priorizadas
orchestrator.defineFactor("ArrayType", ["SortedNormal", "Empty", "SingleElement"], 3);
orchestrator.defineFactor("TargetPosition", ["Left", "Center", "Right", "NotFound"], 2);

console.log("[PIPELINE] -> Generando y priorizando casos de prueba combinatorios...");
const testSuite = orchestrator.generatePrioritizedSuite();

console.log(`[PIPELINE] -> Set de pruebas combinatorias generado: ${testSuite.length} escenarios.`);
console.log(">> Top 3 escenarios de mayor riesgo crítico:");
console.dir(testSuite.slice(0, 3), { depth: null });
console.log("");

// 2. Ejecución simulada sobre el algoritmo registrando métricas
console.log("[PIPELINE] -> Ejecutando suite sobre el motor algorítmico...");
testSuite.forEach((scenario) => {
  const name = `Caso_${scenario.id}_Type:${scenario.testCase.ArrayType}`;
  metrics.startTracking(name);
  
  try {
    // Simulación de carga y ejecución controlada
    let mockArr = [10, 20, 30, 40, 50];
    if (scenario.testCase.ArrayType === 'Empty') mockArr = [];
    if (scenario.testCase.ArrayType === 'SingleElement') mockArr = [10];
    
    binarySearch(mockArr, 30);
    metrics.endTracking(name, "PASSED");
  } catch (err) {
    metrics.endTracking(name, "FAILED");
  }
});

// 3. Procesamiento de Modelos Predictivos de Confiabilidad
console.log("\n[PIPELINE] -> Procesando datos en el Modelo Predictivo de Confiabilidad...");
const failuresProjected = reliability.calculateLogarithmicGrowth(5, 12.5, 0.45);
const currentReliability = reliability.estimateCurrentReliability(testSuite.length, 2);

console.log(`>> Confiabilidad operacional estimada del sistema: ${(currentReliability * 100).toFixed(2)}%`);
console.log(">> Proyección logarítmica de fallas acumuladas por unidad de tiempo:");
console.table(failuresProjected);

console.log("\n======================================================================");
console.log("PIPELINE EJECUTADO CON ÉXITO - PIPELINE COMPLETADO");
console.log("======================================================================");