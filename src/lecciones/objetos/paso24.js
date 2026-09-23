// ¿Qué es la desestructuración de objetos y cómo funciona?
//
// La desestructuración de objetos es una característica poderosa de JavaScript que te permite
// extraer valores de objetos y asignarlos a variables de una manera más concisa y legible.
//
// Forma parte de la especificación ES6 (ECMAScript 2015) y se convirtió en una herramienta
// esencial para muchos desarrolladores.
//
// La desestructuración puede simplificar tu código, especialmente al trabajar con objetos
// complejos o cuando necesitás extraer varios valores de una vez.
//
// En su núcleo, se trata de desempaquetar valores de objetos en variables distintas. En lugar de
// acceder a las propiedades una por una, extraés varias en una sola declaración.
//
// Arranquemos con un ejemplo para ilustrar cómo funciona:

const personaDestructurada = { name: "Alice", age: 30, city: "New York" };

const { name: nombreDestructurado, age: edadDestructurada } = personaDestructurada;

console.log(nombreDestructurado); // Alice
console.log(edadDestructurada); // 30

// Acá estamos extrayendo las propiedades name y age del objeto personaDestructurada. Usamos la
// sintaxis clave: variableNueva para darle un nombre distinto a cada variable, así evitamos
// pisar variables existentes en el mismo scope.
//
// Si querés usar el mismo nombre que la propiedad, alcanza con escribir solo la clave:

const usuarioDestructurado = { nombre: "John", apellido: "Doe" };
const { nombre } = usuarioDestructurado;
console.log(nombre); // John

// La desestructuración también te permite establecer valores predeterminados. Si una propiedad no
// existe en el objeto, podés especificar un valor de respaldo:

const personaPredeterminada = { name: "Alice", age: 30, city: "New York" };
const { name: nombrePredeterminado, age: edadPredeterminada, country: paisPredeterminado = "Unknown" } = personaPredeterminada;

console.log(paisPredeterminado); // Unknown

// Acá, como country no existe en personaPredeterminada, la variable paisPredeterminado toma el
// valor por defecto "Unknown".
//
// Otro caso común es la desestructuración de objetos anidados. Podés extraer propiedades anidadas
// usando otro conjunto de llaves:

const recetaDestructurada = {
  name: "Chocolate Cake",
  ingredients: {
    flour: "2 cups",
    sugar: "1 cup",
  },
};

const { ingredients: { flour: harinaDestructurada } } = recetaDestructurada;
console.log(harinaDestructurada); // 2 cups

// Esto es equivalente a acceder a la propiedad directamente:

const harinaDirecta = recetaDestructurada.ingredients.flour;
console.log(harinaDirecta); // 2 cups

// También existe la notación abreviada para crear objetos. Cuando los nombres de las propiedades
// coinciden con los nombres de las variables, podés omitir el valor:

const nombreAbreviado = "Bob";
const edadAbreviada = 25;

const personaAbreviada = { name: nombreAbreviado, age: edadAbreviada };
console.log(personaAbreviada); // { name: "Bob", age: 25 }

// Esa notación abreviada es útil cuando devolvés objetos desde funciones o creás objetos con
// varias propiedades:

function crearPersona(name, age) {
  return { name, age };
}

const personaCreada = crearPersona("Charlie", 35);
console.log(personaCreada); // { name: "Charlie", age: 35 }

// --- Conclusión ---
// La desestructuración de objetos y la notación abreviada son características poderosas que
// hacen tu código más conciso y fácil de leer, sobre todo cuando trabajás con estructuras de
// datos complejas o pasás varios valores entre funciones.