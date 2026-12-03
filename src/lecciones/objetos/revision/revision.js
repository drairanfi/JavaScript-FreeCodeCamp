// Revisión de objetos de JavaScript
//
// Un objeto agrupa propiedades. Cada propiedad tiene una clave y un valor.
// Para leer una propiedad, podés usar la notación de punto o de corchetes.
const reviewPersonAccess = {
  name: "Alice",
  age: 30,
  city: "New York"
};

console.log(reviewPersonAccess.name); // Alice
console.log(reviewPersonAccess["name"]); // Alice

// Para agregar o actualizar una propiedad, usá el operador de asignación
// con cualquiera de las dos notaciones.

const reviewPersonAssignment = {
  name: "Alice",
  age: 30
};

reviewPersonAssignment.job = "Engineer";
reviewPersonAssignment["hobby"] = "Knitting";
console.log(reviewPersonAssignment); // {name: 'Alice', age: 30, job: 'Engineer', hobby: 'Knitting'}

// Para eliminar una propiedad, usá el operador delete.
const reviewPersonDeletion = {
  name: "Alice",
  age: 30,
  job: "Engineer"
};

delete reviewPersonDeletion.job;

console.log(reviewPersonDeletion.job); // undefined

// hasOwnProperty() devuelve true si la propiedad es propia del objeto,
// no si la hereda de su prototipo.
const reviewPersonLegacyCheck = {
  name: "Alice",
  age: 30
};

console.log(reviewPersonLegacyCheck.hasOwnProperty("name")); // true
console.log(reviewPersonLegacyCheck.hasOwnProperty("job")); // false

// Preferí Object.hasOwn(objeto, clave): no depende de que el objeto tenga
// el método hasOwnProperty y comprueba la existencia sin mirar el valor.
const reviewPersonOwnCheck = {
  name: "Alice",
  age: 30
};

console.log(Object.hasOwn(reviewPersonOwnCheck, "name")); // true
console.log(Object.hasOwn(reviewPersonOwnCheck, "job")); // false

// Mirá la diferencia entre comprobar si existe una propiedad y evaluar su valor.
const reviewObjectSettings = {
  darkMode: false,
  fontSize: 0,
  language: null
};

console.log(Object.hasOwn(reviewObjectSettings, "darkMode")); // true: existe aunque valga false
console.log(Object.hasOwn(reviewObjectSettings, "fontSize")); // true: existe aunque valga 0
console.log(Object.hasOwn(reviewObjectSettings, "theme")); // false: nunca se agregó

// El if evalúa el valor, no comprueba si existe la propiedad.
if (reviewObjectSettings.darkMode) {
  console.log("Dark mode on"); // No se imprime porque darkMode vale false.
}

// Object.hasOwn() distingue entre una propiedad ausente y una que vale false.
if (Object.hasOwn(reviewObjectSettings, "darkMode")) {
  console.log("darkMode exists, value is:", reviewObjectSettings.darkMode); // darkMode exists, value is: false
}

// El operador in devuelve true si la propiedad existe, sea propia o heredada.
const reviewPersonInCheck = {
  name: "Bob",
  age: 25
};

console.log("name" in reviewPersonInCheck); // true

// Para leer una propiedad anidada, encadená los accesos con puntos o corchetes.
const reviewPersonContact = {
  name: "Alice",
  age: 30,
  contact: {
    email: "alice@example.com",
    phone: {
      home: "123-456-7890",
      work: "098-765-4321"
    }
  }
};

console.log(reviewPersonContact.contact.phone.work); // "098-765-4321"

// Los valores primitivos son inmutables: string, number, bigint, boolean,
// symbol, undefined y null. Reasignar una variable no cambia el valor original.
// Los objetos, incluidos los arreglos y las funciones, pueden tener propiedades.

// Un método es una función guardada en una propiedad. Cuando llamás a este
// método con reviewPersonGreeting.sayHello(), this apunta a reviewPersonGreeting.
const reviewPersonGreeting = {
  name: "Bob",
  age: 30,
  sayHello: function() {
    return "Hello, my name is " + this.name;
  }
};

console.log(reviewPersonGreeting.sayHello()); // "Hello, my name is Bob"

// Un constructor se invoca con new para crear e inicializar un objeto.
// Si no le pasás argumentos, new Object() crea un objeto vacío.
new Object();

// El encadenamiento opcional (?.) devuelve undefined si el valor sobre el
// que intentás acceder a una propiedad o hacer una llamada es null o undefined.
const reviewOptionalUser = {
  name: "John",
  profile: {
    email: "john@example.com",
    address: {
      street: "123 Main St",
      city: "Somewhere"
    }
  }
};

console.log(reviewOptionalUser.profile?.address?.street); // "123 Main St"
console.log(reviewOptionalUser.profile?.phone?.number); // undefined

// Con la desestructuración podés extraer propiedades en una sola declaración.
// Si querés darles otro nombre a las variables, escribí clave: variable.
const reviewPersonDestructuring = { name: "Alice", age: 30, city: "New York" };

const { name: reviewPersonName, age: reviewPersonAge } = reviewPersonDestructuring;

console.log(reviewPersonName); // Alice
console.log(reviewPersonAge); // 30

// JSON (Notación de Objetos de JavaScript) es un formato de texto para
// guardar datos o intercambiarlos entre sistemas. Las claves van entre comillas dobles.
// {
//   "name": "Alice",
//   "age": 30,
//   "isStudent": false,
//   "list of courses": ["Mathematics", "Physics", "Computer Science"]
// }

// Usá JSON.stringify() para convertir un objeto de JavaScript en texto JSON.
const reviewJsonUser = {
  name: "John",
  age: 30,
  isAdmin: true
};

const reviewSerializedUser = JSON.stringify(reviewJsonUser);
console.log(reviewSerializedUser); // '{"name":"John","age":30,"isAdmin":true}'

// Usá JSON.parse() para convertir texto JSON válido en un valor de JavaScript.
// En este ejemplo, el resultado es un objeto.
const reviewStoredUser = '{"name":"John","age":30,"isAdmin":true}';
const reviewParsedUser = JSON.parse(reviewStoredUser);

console.log(reviewParsedUser); // { name: 'John', age: 30, isAdmin: true }
