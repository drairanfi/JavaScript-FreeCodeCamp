// Construye una Calculadora Factorial
// Un factorial es el producto de un número entero y todos los enteros por debajo de él. Por ejemplo, el factorial de 5 es 5 * 4 * 3 * 2 * 1 = 120. En este laboratorio, crearás un calculador de factoriales que toma un número del usuario y calcula el factorial de ese número.

// Objetivo: Cumplir con las historias de usuario a continuación y pasar todas las pruebas para completar el laboratorio.

// Historias de usuario:

// Debes declarar una variable num y asignarle un número de tu elección. El número asignado debe estar entre 1 y 20 inclusive.
// Crea una función llamada factorialCalculator que toma un número como argumento y devuelve el factorial de ese número.
// Dentro de la función, declara una variable result y asígnale el valor de 1. Usando un bucle, itera a través de todos los números desde 1 hasta el número de entrada (inclusive) y para cada número, multiplica la variable result por el número actual y asigna el resultado a la variable result. Puedes elegir usar un bucle for, bucle while, o bucle do...while aquí.
// Debes llamar a la función factorialCalculator con num como argumento y asignar el resultado a la variable factorial.
// Debes almacenar la salida final en el formato Factorial of [num] is [factorial] y asignarlo a la variable resultMsg.
// Debes imprimir el valor de resultMsg en la consola.

const num = 5;

function factorialCalculator(num){
  let result = 1;

    for (let i = num; i > 1; i--){
    result *= i;
    } // 1 iteracion = 5
      // 2 iteracion = 5 - 1 = 4 x 5 = 20
      // 3 itercaion = 4 - 1  = 3 x 20 = 60
      // 4 iteracion = 3 - 1 = 2 x 60 = 120
       

  return result;
}

const factorial = factorialCalculator(num);
const resultMsg = `Factorial of ${num} is ${factorial}`;

console.log(resultMsg);

// TIP: ORDEN DE EJECUCIÓN:
// JavaScript sigue este orden:
// 1. Inicialización: let i = num → i vale 5.
// 2. Condición: i > 1 → ¿5 es mayor que 1? Sí.
// 3. Código: result *= i → multiplica por 5.
// 4. Actualización: i-- → ahora i vale 4.
// 5. Vuelve a comprobar la condición.