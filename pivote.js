let pasos = 0;
function quickSort(arr, elegirPivote) {
  if (arr.length <= 1) return arr;
  const pivotIndex = elegirPivote(arr); // función para elegir el pivote
  const pivot = arr[pivotIndex];
  const left = [];
  const right = [];
  for (let i = 0; i < arr.length; i++) {
    if (i === pivotIndex) continue;
    pasos++;
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }


  return [...quickSort(left, elegirPivote), pivot, ...quickSort(right, elegirPivote)];
}
function pivoteInicio(arr) {
  return 0;
}
function pivoteFinal(arr) {
  return arr.length - 1;
}
function pivoteMedio(arr) {
  return Math.floor(arr.length / 2);
}
function pivoteAleatorio(arr) {
  return Math.floor(Math.random() * arr.length);
}

const ordenado = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const invertido = [9, 8, 7, 6, 5, 4, 3, 2, 1];
const aleatorio = [4, 9, 1, 7, 2, 5, 8, 3, 6];

// Función para ejecutar y mostrar resultados
function contarPasos(arr, elegirPivote, descripcion) {
  pasos = 0; // Reiniciar contador
  const resultado = quickSort(arr, elegirPivote);
  console.log( 'Resultado ', resultado,descripcion);
  console.log('Número de iteraciones :', pasos,descripcion);
}

// Pruebas con diferentes pivotes y arreglos
contarPasos(ordenado, pivoteInicio, "inicio ordenado");
contarPasos(ordenado, pivoteFinal, "final ordenado");
contarPasos(ordenado, pivoteMedio, "medio ordenado");
contarPasos(ordenado, pivoteAleatorio, "aleatorio ordenado");

contarPasos(invertido, pivoteInicio, "inicio invertido");
contarPasos(invertido, pivoteFinal, "final invertido");
contarPasos(invertido, pivoteMedio, "medio invertido");
contarPasos(invertido, pivoteAleatorio, "aleatorio invertido");

contarPasos(aleatorio, pivoteInicio, "inicio aleatorio");
contarPasos(aleatorio, pivoteFinal, "final aleatorio");
contarPasos(aleatorio, pivoteMedio, "medio aleatorio");
contarPasos(aleatorio, pivoteAleatorio, "aleatorio aleatorio");





