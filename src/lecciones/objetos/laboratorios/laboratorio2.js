// Construir un Juego de Cuestionario
// Objetivo: Cumplir con las historias de usuario a continuación y pasar todas las pruebas para completar el laboratorio.

// Historias de usuario:

// Deberías crear un array llamado questions.
// El array questions debe contener al menos cinco objetos, cada uno con las claves category, question, choices y answer.
// La clave category debe tener el valor de una cadena que represente una categoría de pregunta.
// La clave question debe tener el valor de una cadena que represente una pregunta.
// La clave choices debe tener el valor de un array que contenga tres cadenas, que son respuestas alternativas a la pregunta.
// La clave answer debe tener el valor de una cadena, que representa la respuesta correcta a la pregunta. Además, el valor de answer debe estar incluido en el array choices.
// Debes tener una función llamada getRandomQuestion que tome un array de preguntas como parámetro y devuelva un objeto de pregunta aleatoria del array.
// Debes tener una función llamada getRandomComputerChoice que tome el array de las opciones disponibles como parámetro y devuelva una respuesta aleatoria a la pregunta seleccionada.
// Debes tener una función llamada getResults que tome el objeto de pregunta como primer parámetro y la elección de la computadora como segundo parámetro. La función debe devolver The computer's choice is correct! si la respuesta es correcta. De lo contrario, devuelve The computer's choice is wrong. The correct answer is: <correct-answer>, donde <correct-answer> es el valor de la respuesta correcta a la pregunta elegida

const questions = [
  {
    category: "Mazda",
    question: "¿Qué modelo es?",
    choices: ["2024", "2025", "2026"],
    answer: "2026"
  },
  {
    category: "Geografía",
    question: "¿Cuál es la capital de Colombia?",
    choices: ["Bogotá", "Medellín", "Cali"],
    answer: "Bogotá"
  },
  {
    category: "Matemáticas",
    question: "¿Cuánto es 5 x 5?",
    choices: ["15", "25", "30"],
    answer: "25"
  },
  {
    category: "Programación",
    question: "¿Qué lenguaje se utiliza para dar estilos a una web?",
    choices: ["HTML", "CSS", "JavaScript"],
    answer: "CSS"
  },
  {
    category: "Tecnología",
    question: "¿Qué empresa creó el iPhone?",
    choices: ["Samsung", "Apple", "Google"],
    answer: "Apple"
  }
];

function getRandomQuestion(arr){
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}

function getRandomComputerChoice(choices) {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getResults(question, choice){
  if (choice === question.answer){
    return "The computer's choice is correct!";
  } else {
     return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
  }
}
