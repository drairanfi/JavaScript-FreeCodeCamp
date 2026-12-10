// Construye una Colección de Registros
// Está creando una función que ayuda en el mantenimiento de una colección de álbumes musicales. La colección se organiza como un objeto que contiene múltiples álbumes que también son objetos. Cada álbum se representa en la colección con un id único como nombre de la propiedad. Dentro de cada objeto álbum, hay varias propiedades que describen información sobre el álbum. No todos los álbumes tienen información completa.

// La función updateRecords toma 4 argumentos representados por los siguientes parámetros de función:

// records - un objeto que contiene varios álbumes individuales
// id - un número que representa un álbum específico en el objeto records
// prop - una cadena que representa el nombre de la propiedad del álbum a actualizar
// value - una cadena que contiene la información utilizada para actualizar la propiedad del álbum
// Objetivo: Cumplir con las historias de usuario a continuación y pasar todas las pruebas para completar el laboratorio.

// Historias de usuario:

// Tu función debe devolver siempre el objeto records completo.
// Si value es una cadena vacía, elimina esa propiedad prop del álbum.
// Si prop no es tracks y value no es una cadena vacía, asigna el value a la prop de ese álbum.
// Si prop es tracks y value no es una cadena de carácteres vacía, pero el álbum no tiene una propiedad tracks, crea un arreglo vacío y agregalo value a él.
// Si la propiedad es tracks y value no es una cadena de caracteres vacía, agregalo value al final del arreglo existente tracks del álbum.
// Nota: Se usa una copia del objeto recordCollection para las pruebas. Tu función no debe referirse directamente al objeto recordCollection, solo al parámetro de la función.

const recordCollection = {
  2548: {
    albumTitle: 'Slippery When Wet',
    artist: 'Bon Jovi',
    tracks: ['Let It Rock', 'You Give Love a Bad Name']
  },
  2468: {
    albumTitle: '1999',
    artist: 'Prince',
    tracks: ['1999', 'Little Red Corvette']
  },
  1245: {
    artist: 'Robert Palmer',
    tracks: []
  },
  5439: {
    albumTitle: 'ABBA Gold'
  }
};


function updateRecords(records, id, prop, value) {
  if (value === "") {
    delete records[id][prop];

  } else if (prop !== "tracks") {
    records[id][prop] = value;

  } else {
    if (!records[id].hasOwnProperty("tracks")) {
      records[id][prop] = [];
    }

    records[id][prop].push(value);
  }

  return records;
}