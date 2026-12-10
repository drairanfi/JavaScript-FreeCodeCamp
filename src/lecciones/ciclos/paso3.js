// ¿Para qué sirve for...in?
// Recorre las claves enumerables de un objeto, incluidas las heredadas.
// La variable del ciclo recibe la clave, no el valor.

// Sintaxis de referencia:
// for (const clave in objeto) {
//   // Código que usa la clave de la iteración actual.
// }

const cycleFruit = {
  name: 'apple',
  color: 'red',
  price: 0.99
};

for (const cycleFruitKey in cycleFruit) {
  console.log(cycleFruit[cycleFruitKey]); // apple, red, 0.99
}

// El ciclo no entra automáticamente en los objetos anidados.
const cycleAddressPerson = {
  name: 'John',
  age: 30,
  address: {
    street: '123 Main St',
    city: 'Anytown',
    state: 'CA'
  }
};

for (const cyclePersonKey in cycleAddressPerson) {
  console.log(cycleAddressPerson[cyclePersonKey]);
}

// Salida: John, 30, { street: '123 Main St', city: 'Anytown', state: 'CA' }.
// Para recorrer también address, anidá otro ciclo for...in.
// Excluí null y los arreglos: typeof devuelve 'object' para ambos.
function isCycleNestedObject(cycleValue) {
  return typeof cycleValue === 'object' && !Array.isArray(cycleValue) && cycleValue !== null;
}

for (const cycleOuterKey in cycleAddressPerson) {
  if (isCycleNestedObject(cycleAddressPerson[cycleOuterKey])) {
    for (const cycleInnerKey in cycleAddressPerson[cycleOuterKey]) {
      console.log(cycleAddressPerson[cycleOuterKey][cycleInnerKey]);
    }
  } else {
    console.log(cycleAddressPerson[cycleOuterKey]);
  }
}

// Salida: John, 30, 123 Main St, Anytown, CA.
// Para recorrer los valores de un arreglo, preferí for...of.
