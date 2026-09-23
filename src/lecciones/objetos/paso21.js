// ¿Qué es JSON y cómo accedés a sus valores usando la notación de corchetes y de puntos?
//
// JSON significa Notación de Objetos de JavaScript. Es un formato de datos liviano, basado en
// texto, que se usa para intercambiar datos entre un servidor y una aplicación web.
//
// Una de las razones por las que JSON es tan popular es que es tanto parseable por máquina como
// legible por humanos.
//
// Como JSON es independiente del lenguaje, podés enviar datos JSON desde una app de Java a una de
// Python, o desde una app de JavaScript a una de C#.
//
// JSON soporta muchos tipos de datos: objetos, arreglos, cadenas, booleanos, null y números.
// Acá tenés un ejemplo de un objeto JSON:

const jsonEjemplo = {
  name: "Alice",
  age: 30,
  isStudent: false,
  "lista de cursos": ["Matemática", "Física", "Computación"],
};

// Como podés ver, JSON usa pares de clave-valor y cada par está separado por una coma. En JSON
// cada clave va envuelta en comillas dobles, de lo contrario recibís un error.
//
// Para acceder a los datos de un objeto JSON podés usar la notación de puntos o la de corchetes.
// Con la notación de puntos accedemos a la edad del objeto:

console.log(jsonEjemplo.age); // 30

// En una app real, el objeto JSON llega desde un servidor (por ejemplo, con fetch o un import de
// tipo JSON). Acá lo simulamos con un objeto literal.
//
// La notación de corchetes es útil para acceder a claves con espacios o caracteres especiales.
// Accedamos al arreglo "lista de cursos":

console.log(jsonEjemplo["lista de cursos"]); // ["Matemática", "Física", "Computación"]

// Si intentás usar notación de puntos con una clave que tiene espacios, recibís un error de
// sintaxis. Por eso, para esas claves, siempre usá corchetes.
//
// --- Conclusión ---
// JSON es un formato versátil que guarda muchos tipos de datos, incluidos arreglos y objetos
// anidados. Con la notación de puntos o de corchetes podés acceder fácilmente a los valores
// almacenados dentro de un objeto JSON.