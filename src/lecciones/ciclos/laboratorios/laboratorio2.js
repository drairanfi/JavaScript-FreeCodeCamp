// Debes crear una función llamada repeatStringNumTimes que tome dos parámetros: una cadena y un número.
// La función debe devolver la cadena repetida el número especificado de veces.
// Si el número es menor o igual a cero, la función debe devolver una cadena vacía.

function repeatStringNumTimes(str, num){
    if (num <= 0) {
        return "";
    }

    let result = ""
    for (let i = 0; i < num; i++) {
        result += str
    }
    return result;
}

console.log(repeatStringNumTimes("hola", 6));