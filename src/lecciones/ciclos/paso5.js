// ¿Para qué sirven break y continue?
// break termina el ciclo antes de tiempo; continue salta el resto de la
// iteración actual y pasa a la siguiente.

// Este ejemplo se detiene al llegar a 5: muestra del 0 al 4.
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break;
  }
  console.log(i);
}

// Este ejemplo llega hasta 9, pero omite el 5.
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    continue;
  }
  console.log(i);
}

// Si tenés ciclos anidados, podés usar una etiqueta para indicar el ciclo
// que querés terminar con break o continuar con continue.
outerLoop: for (let i = 0; i < 3; i++) {
  innerLoop: for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) {
      break outerLoop;
    }
    console.log(`i: ${i}, j: ${j}`);
  }
}

// break outerLoop sale de ambos ciclos. Salida:
// i: 0, j: 0
// i: 0, j: 1
// i: 0, j: 2
// i: 1, j: 0
