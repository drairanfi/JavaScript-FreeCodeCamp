// ¿Cómo funcionan los bucles e iteraciones en JavaScript?
// Un ciclo repite un bloque de código. Podés usarlo para mostrar los elementos
// de una lista o mover un personaje unos píxeles en cada iteración.

// Sintaxis de referencia:
// for (inicialización; condición; actualización) {
//   // Código que se ejecuta en cada iteración.
// }

// La inicialización se ejecuta una sola vez. La condición se evalúa antes
// de cada iteración y la actualización se ejecuta después del cuerpo.
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// Este ejemplo muestra del 0 al 4. Cuando i llega a 5, la condición es falsa.
// Si la condición nunca se vuelve falsa y no salís con break, el ciclo es infinito.
// También podés anidar ciclos: poné un ciclo dentro de otro.
