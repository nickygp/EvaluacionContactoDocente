/**
 * Implementación de Búsqueda Binaria con validación rígida de contratos.
 */

function binarySearch(arr, target) {
  // Precondición contractual 1: El primer argumento debe ser un arreglo
  if (!Array.isArray(arr)) {
    throw new TypeError("El contrato de entrada exige una estructura de tipo Array.");
  }

  // Precondición contractual 2: El arreglo debe estar ordenado de forma ascendente
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      throw new Error("Violación de precondición: El arreglo suministrado no se encuentra ordenado.");
    }
  }

  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    
    if (arr[mid] === target) {
      // Postcondición contractual: El índice retornado debe contener exactamente al elemento objetivo
      return mid;
    }
    
    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  // Postcondición contractual cuando el elemento no existe
  return -1;
}

module.exports = { binarySearch };