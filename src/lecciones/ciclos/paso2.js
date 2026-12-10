// ¿Cómo funciona for...of?
// Usalo para recorrer los valores de un iterable, como un arreglo o una cadena.

// Sintaxis de referencia:
// for (const valor of iterable) {
//   // Código que usa el valor de la iteración actual.
// }

const cycleNumbers = [1, 2, 3, 4, 5];

for (const cycleNumber of cycleNumbers) {
  console.log(cycleNumber);
}

// En una cadena, el ciclo recorre sus caracteres.
const cycleText = 'freeCodeCamp';

for (let cycleChar of cycleText) {
  console.log(cycleChar);
}

// Podés usar let o const. Usá let si necesitás reasignar la variable.
// Este ejemplo captura el TypeError para que el resto del archivo siga.
try {
  for (const cycleNumber of cycleNumbers) {
    console.log(cycleNumber);
    cycleNumber = cycleNumber + 1;
  }
} catch (cycleAssignmentError) {
  if (!(cycleAssignmentError instanceof TypeError)) throw cycleAssignmentError;
  console.log(cycleAssignmentError.name); // TypeError
}

// Si el arreglo contiene objetos, cada iteración recibe uno de ellos.
const cyclePeople = [
  { name: 'John', age: 30 },
  { name: 'Jane', age: 25 },
  { name: 'Jim', age: 40 }
];

for (const cyclePerson of cyclePeople) {
  console.log(`${cyclePerson.name} is ${cyclePerson.age} years old`);
}
