// En este taller, construirás un analizador de oraciones que tomará una oración y obtendrá el conteo del número de palabras, vocales, consonantes y signos de puntuación.

// Para comenzar, crea una función getVowelCount con un parámetro llamado sentence. Tu función debe devolver el número total de vocales en una oración. Para este taller, solo se consideran vocales las letras a, e, i, o y u.

function getVowelCount(sentence) {

    const letters = ["a", "e", "i", "o", "u"];
    let count = 0;

    sentence = sentence.toLowerCase();

    for (const letter of sentence) {
        if (letters.includes(letter)) {
            count++;
        }

    }
    return count;
}

console.log(getVowelCount("Apples are tasty fruits"));