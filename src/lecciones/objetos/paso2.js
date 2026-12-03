// ¿Cómo eliminás propiedades de un objeto?
// Usá delete cuando quieras eliminar una propiedad del objeto original.

const objectDeletePerson = {
  name: "Alice",
  age: 30,
  job: "Engineer"
};

delete objectDeletePerson.job;

console.log(objectDeletePerson.job); // undefined

// Si querés conservar el original, usá desestructuración con rest (...).
// El nuevo objeto solo contiene las propiedades que no extrajiste.

const objectRestPerson = {
  name: "Bob",
  age: 25,
  job: "Designer",
  city: "New York"
};

const { job: objectRestJob, city: objectRestCity, ...objectRemainingProperties } =
  objectRestPerson;

// { name: "Bob", age: 25 }
console.log(objectRemainingProperties);
