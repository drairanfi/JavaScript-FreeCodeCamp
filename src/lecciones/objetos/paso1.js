// ¿Qué es un objeto y cómo accedés a sus propiedades?
// Un objeto agrupa valores y funciones relacionados. Cada propiedad tiene
// una clave y un valor, separados por dos puntos: { clave: valor }.
const objectAccessPerson = {
  name: "Alice",
  age: 30,
  city: "New York"
};

// Usá el punto si conocés la clave y es un identificador válido.
console.log(objectAccessPerson.name); // Alice
console.log(objectAccessPerson.age); // 30

// Con corchetes podés usar una cadena para indicar la clave.
console.log(objectAccessPerson["name"]); // Alice
console.log(objectAccessPerson["age"]); // 30

// Usá corchetes si la clave tiene espacios o empieza con un número.

const oddObject = {
  "1stProperty": "Hello",
  "property with spaces": "World"
};

console.log(oddObject["1stProperty"]); // Hello
console.log(oddObject["property with spaces"]); // World

// También podés guardar la clave en una variable para elegirla dinámicamente.
const objectDynamicPerson = {
  name: "Alice",
  age: 30,
  city: "Wonderland"
};

const objectDynamicKey = "city";
console.log(objectDynamicPerson[objectDynamicKey]); // Wonderland

// Los valores de un objeto pueden ser cadenas, números, arreglos u otros objetos.
