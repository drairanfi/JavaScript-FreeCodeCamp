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

const vowelCount = getVowelCount("Apples are tasty fruits");
console.log(`Vowel Count: ${vowelCount}`);

function getConsonantCount(sentence) {
    const vowels = "aeiou";
    let count = 0;

    for (const char of sentence.toLowerCase()) {
        if (char >= "a" && char <= "z" && !vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

const consonantCount = getConsonantCount("Coding is fun");
console.log(`Consonant Count: ${consonantCount}`);

function getPunctuationCount(sentence) {
    const punctuations = ".,!?;:-()[]{}\"'–";
    let count = 0;

    for (const char of sentence) {
        if (punctuations.includes(char)) {
            count++;
        }
    }
    return count;
}

const punctuationCount = getPunctuationCount("WHAT?!?!?!?!?");
console.log(`Punctuation Count: ${punctuationCount}`);

function getWordCount(sentence) {
    if (sentence.trim() === "") {
        return 0;
    }

    const words = sentence.trim().split(" ");
    let count = 0;

    for (const word of words) {
        if (word !== "") {
            count++;
        }
    }

    return count;

const wordCount = getWordCount("I love freeCodeCamp");
console.log(`Word Count: ${wordCount}`);
}
