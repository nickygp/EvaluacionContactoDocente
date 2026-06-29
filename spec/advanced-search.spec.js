const fc = require('fast-check');
const { binarySearch } = require('../src/binary-search');
const hybridCore = require('../framework/hybrid-core');
const metrics = require('../framework/metrics-analyzer');

describe("Suite de Verificación Avanzada - Algoritmo de Búsqueda Binaria", () => {
  
  beforeEach(() => {
    metrics.startTracking(this.toString());
  });

  afterEach(() => {
    metrics.endTracking(this.toString(), "PASSED");
  });

  // 1. PROPERTY-BASED TESTING
  it("Debería validar la propiedad de invarianza posicional sobre arreglos ordenados generados aleatoriamente", () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer()).map(arr => [...new Set(arr)].sort((a, b) => a - b)),
        fc.integer(),
        (sortedArr, target) => {
          const index = binarySearch(sortedArr, target);
          
          if (index !== -1) {
            return sortedArr[index] === target;
          } else {
            return !sortedArr.includes(target);
          }
        }
      )
    );
  });

  // 2. CONTRACT TESTING & BOUNDARIES
  it("Debería lanzar excepciones explícitas cuando se violan los contratos de precondición de ordenamiento", () => {
    const arrayDesordenado = [10, 5, 20, 15];
    expect(() => {
      binarySearch(arrayDesordenado, 5);
    }).toThrowError(/Violación de precondición/);
  });

  it("Debería comportarse correctamente bajo los límites extremos de tipos generados por el core híbrido", () => {
    const boundaryArrays = hybridCore.generateTypeBoundaries('array');
    
    boundaryArrays.forEach(arr => {
      const cleanArray = arr.filter(x => typeof x === 'number' && !isNaN(x)).sort((a,b) => a-b);
      if(cleanArray.length > 0) {
        const target = cleanArray[0];
        const res = binarySearch(cleanArray, target);
        expect(cleanArray[res]).toBe(target);
      }
    });
  });

  // 3. INTEGRATION TRACKING & MOCKING EXERCISE
  it("Debería registrar correctamente las trazas de comunicación inter-módulos mediante espías analíticos", () => {
    const mockComponent = {
      logResult: (idx) => `El índice calculado fue: ${idx}`
    };

    const spy = hybridCore.createCustomSpy(mockComponent, 'logResult', (idx) => {
      return `[SPY INTERCEPTED] -> ${idx}`;
    });

    const targetIndex = binarySearch([1, 2, 3, 4, 5], 3);
    const textOutput = mockComponent.logResult(targetIndex);

    expect(spy.callCount).toBe(1);
    expect(spy.calls[0].arguments[0]).toBe(2);
    expect(textOutput).toContain("[SPY INTERCEPTED]");

    hybridCore.trackIntegration("BinarySearchSpec", "MockComponent", "logResult", "SUCCESS");
    spy.restore();
  });
});