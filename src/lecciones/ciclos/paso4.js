// ¿En qué se diferencian while y do...while?
// while evalúa la condición antes de ejecutar el cuerpo. Si arranca siendo
// falsa, el cuerpo no se ejecuta.

// Sintaxis de referencia:
// while (condición) {
//   // Código que se ejecuta mientras la condición sea verdadera.
// }

let whileCounter = 0;
while (whileCounter < 5) {
  console.log(whileCounter);
  whileCounter++;
}

// do...while evalúa la condición después de ejecutar el cuerpo.
// Usalo si necesitás ejecutar el bloque al menos una vez.

// Sintaxis de referencia:
// do {
//   // Código que se ejecuta al menos una vez.
// } while (condición);

let doWhileCounter = 0;
do {
  console.log(doWhileCounter);
  doWhileCounter++;
} while (doWhileCounter < 5);

// Los dos ejemplos muestran del 0 al 4. Si ambos contadores empezaran en 5,
// solo do...while imprimiría un valor antes de detenerse.
