// ¿Cómo funcionan JSON.parse() y JSON.stringify()?
//
// Hay dos métodos poderosos en JavaScript para manejar datos JSON: JSON.stringify() y
// JSON.parse(). Se usan para convertir entre cadenas JSON y objetos de JavaScript.
//
// JSON.stringify() convierte un objeto de JavaScript en una cadena JSON. Esto es útil cuando
// querés almacenar o transmitir datos en un formato que pueda compartirse entre sistemas.
//
// Así podés usar JSON.stringify():

const usuarioJson = {
  name: "John",
  age: 30,
  isAdmin: true,
};

const cadenaJsonUsuario = JSON.stringify(usuarioJson);
console.log(cadenaJsonUsuario); // {"name":"John","age":30,"isAdmin":true}

// JSON.stringify() también acepta un parámetro opcional llamado replacer, que puede ser una
// función o un arreglo. Con un arreglo elegís qué propiedades querés convertir a cadena:

const devObjetoJson = {
  firstName: "Jessica",
  isAwesome: true,
  isMusician: true,
  country: "USA",
};

// result: {"firstName":"Jessica","country":"USA"}
console.log(JSON.stringify(devObjetoJson, ["firstName", "country"]));

// En este ejemplo, devObjetoJson tiene cuatro propiedades. Al pasar el arreglo como segundo
// parámetro, el resultado es una cadena con solo firstName y country.
//
// Otro parámetro opcional de JSON.stringify() es el spacer, que controla el espaciado del
// resultado para que sea más legible:

const cadenaDevEspaciada = JSON.stringify(devObjetoJson, null, 2);
console.log(cadenaDevEspaciada);
// {
//   "firstName": "Jessica",
//   "isAwesome": true,
//   "isMusician": true,
//   "country": "USA"
// }

// La mayoría de las veces no vas a usar estos parámetros opcionales, pero está bueno conocerlos.
//
// JSON.parse() hace el camino inverso: convierte una cadena JSON de nuevo en un objeto de
// JavaScript. Es útil cuando recuperás datos JSON de un servidor o de localStorage y necesitás
// manipularlos en tu app. Vas a aprender más sobre localStorage en una lección futura.
//
// Acá tenés un ejemplo con JSON.parse():

const cadenaJsonCruda = '{"name":"John","age":30,"isAdmin":true}';
const objetoJsonUsuario = JSON.parse(cadenaJsonCruda);
console.log(objetoJsonUsuario); // { name: 'John', age: 30, isAdmin: true }

// Esto te permite trabajar con los datos como un objeto normal de JavaScript, lo que facilita su
// manipulación.
//
// --- Conclusión ---
// JSON.stringify() serializa un objeto a cadena y JSON.parse() deserializa una cadena a objeto.
// Juntos te permiten mover datos entre tu app y el mundo exterior.