// Crear un validador de manifiestos de carga
// En este laboratorio, usarás JavaScript para normalizar y validar manifiestos de carga. Un manifiesto de carga es un documento que típicamente lista los bienes que se transportan (por ejemplo, por barco o tren) e incluye detalles sobre esos bienes.

// Cada manifiesto de carga se representará como un objeto con las siguientes propiedades:

// containerId: un entero positivo que identifica el contenedor de carga asociado.
// destination: una cadena no vacía (después de eliminar espacios en blanco) que indica el destino objetivo de la carga.
// weight: un número positivo que representa el peso de la carga.
// unit: una cadena que describe la unidad de la propiedad weight de la carga (ya sea "kg" para kilogramos o "lb" para libras).
// hazmat: un valor booleano que indica si se requiere manejo de material peligroso.
// Ejemplo de objeto manifiesto de carga:

// {
//   containerId: 1,
//   destination: "Monterey, California, USA",
//   weight: 831,
//   unit: "lb",
//   hazmat: false
// }
// Objetivo: Cumplir con las historias de usuario a continuación y pasar todas las pruebas para completar el laboratorio.

// Historias de usuario:

// Debes implementar una función llamada normalizeUnits con un parámetro manifest.
// La función no debe modificar el objeto manifest original y siempre debe devolver un nuevo objeto donde weight esté normalizado a kilogramos y unit esté establecido en "kg".
// Si el weight del objeto manifest está expresado en libras (unit: "lb"), la función debe convertir el weight a kilogramos usando la conversión aproximada 1 lb = 0.45 kg y actualizar la unit en consecuencia.
// Si el weight ya está expresado en kilogramos (unit: "kg"), el weight y la unit deben permanecer sin cambios.
// Debes implementar una función llamada validateManifest con un parámetro manifest.
// La función no debe modificar el objeto manifest original y siempre debe devolver un nuevo objeto.
// Si el manifest de entrada es válido (sin propiedades faltantes o inválidas), la función debe devolver un objeto vacío.
// Si el manifest de entrada no es válido, la función debe devolver un objeto que contenga entradas para cada propiedad faltante o inválida. Las propiedades faltantes deben tener el valor "Missing" y las propiedades inválidas deben tener el valor "Invalid".
// Ejemplo de valor de retorno donde el objeto de entrada carece de la propiedad destination y tiene una propiedad weight inválida:

// ```js
// {
//   destination: "Missing",
//   weight: "Invalid"
// }
// ```
// Debes implementar una función llamada processManifest con un parámetro manifest. La función debe registrar:
// Si el objeto manifest es válido, Validation success: ${containerId} y luego el weight del manifest en kilogramos, en la forma Total weight: ${weight} kg. Usa normalizeUnits() para esta conversión.
// Si el objeto manifest no es válido, Validation error: ${containerId} y luego el objeto devuelto al llamar a validateManifest() con el objeto manifest.
// Nota: Cada uno de estos dos casos debe tener dos llamadas a console.log().

// Nota: No declares normalizeUnits, validateManifest ni processManifest usando const, ya que las pruebas necesitan reasignarlas.

function normalizeUnits(manifest) {
    let copyObj = { ...manifest };

    if (copyObj.unit === "lb") {
        copyObj.weight = copyObj.weight * 0.45
        copyObj.unit = copyObj.unit.replace("lb", "kg")
    } 
        return copyObj;
}

function validateManifest(manifest) {
    let errors = {};

    if (manifest === null || typeof manifest !== "object") {
        return {
            containerId: "Missing",
            destination: "Missing",
            weight: "Missing",
            unit: "Missing",
            hazmat: "Missing"
        };
    }

    if (manifest.containerId === undefined) {
        errors.containerId = "Missing";
    } else if (
        !Number.isInteger(manifest.containerId) ||
        manifest.containerId <= 0
    ) {
        errors.containerId = "Invalid";
    }

    if (manifest.destination === undefined) {
        errors.destination = "Missing";
    } else if (
        typeof manifest.destination !== "string" ||
        manifest.destination.trim().length === 0
    ) {
        errors.destination = "Invalid";
    }

    if (manifest.weight === undefined) {
        errors.weight = "Missing";
    } else if (
        typeof manifest.weight !== "number" ||
        manifest.weight <= 0 ||
        Number.isNaN(manifest.weight)
    ) {
        errors.weight = "Invalid";
    }

    if (manifest.unit === undefined) {
        errors.unit = "Missing";
    } else if (
        manifest.unit !== "kg" &&
        manifest.unit !== "lb"
    ) {
        errors.unit = "Invalid";
    }

    if (manifest.hazmat === undefined) {
        errors.hazmat = "Missing";
    } else if (typeof manifest.hazmat !== "boolean") {
        errors.hazmat = "Invalid";
    }

    return errors;
}

function processManifest(manifest) {
    const errors = validateManifest(manifest);

    if (
        errors.containerId === undefined &&
        errors.destination === undefined &&
        errors.weight === undefined &&
        errors.unit === undefined &&
        errors.hazmat === undefined
    ) {
        console.log(`Validation success: ${manifest.containerId}`);

        const normalized = normalizeUnits(manifest);
        console.log(`Total weight: ${normalized.weight} kg`);
    } else {
        console.log(`Validation error: ${manifest.containerId}`);
        console.log(errors);
    }
}


console.log(normalizeUnits(
    {
        containerId: 68,
        destination: "Salinas",
        weight: 45.45,
        unit: "kg",
        hazmat: true
    }));

console.log(validateManifest(
    {
        containerId: 2,
        destination: "hola",
        weight: 45.45,
        unit: "kg",
        hazmat: true,
    }));

console.log(processManifest(
    {
        containerId: 2,
        destination: "hola",
        weight: 45.45,
        unit: "kg",
        hazmat: true,
    }));

    //este laboratoria fue hecjo con ayuda de IA
