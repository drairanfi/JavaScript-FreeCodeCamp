// ¿Qué es el operador de encadenamiento opcional y cómo funciona?
//
// El operador de encadenamiento opcional (?.) te permite acceder de forma segura a propiedades
// de objetos o llamar métodos sin preocuparte de si existen. Es como una red de seguridad para
// trabajar con objetos que podrían tener partes faltantes.

const personaEncadenamiento = {
  name: "Alice",
  age: 30,
};

console.log(personaEncadenamiento.name); // Alice
console.log(personaEncadenamiento.job); // undefined

// En este ejemplo, personaEncadenamiento.name existe, así que muestra Alice. Pero la propiedad
// job no existe, por lo que da undefined.
//
// Ahora, imaginate que querés acceder a una propiedad de un objeto que podría no existir. Sin el
// operador opcional, acceder a personaEncadenamiento.address.street tiraría un Uncaught TypeError,
// porque address es undefined y no podemos acceder a street sobre undefined.
//
// Acá es donde el operador de encadenamiento opcional resulta útil. Este ejemplo lo hace de forma
// segura:

const usuarioEncadenamiento = {
  name: "John",
  profile: {
    email: "john@example.com",
    address: {
      street: "123 Main St",
      city: "Somewhere",
    },
  },
};

console.log(usuarioEncadenamiento?.profile?.address?.street); // 123 Main St
console.log(usuarioEncadenamiento?.profile?.phone?.number); // undefined

// Al usar ?., le decimos a JavaScript que solo continúe con la operación si el valor antes del
// ?. existe y no es null ni undefined.
//
// Si el valor antes del ?. es null o undefined, JavaScript devuelve undefined en lugar de
// intentar continuar con la operación y generar un error.
//
// --- Conclusión ---
// El operador de encadenamiento opcional es más útil cuando no estás seguro de si una propiedad
// o un método existe. Ayuda a prevenir errores y hace tu código más robusto.