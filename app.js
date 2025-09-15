// Variables globales
let arrayAmigos = [];
let numeroAmigos = 0;
const regexNombreUsuario = /^[a-zA-Z\s]+$/;

// Función para agregar amigo

function agregarAmigo() {
  let nombreAmigo = obtenerElementoHTMLPorId("amigo").value.trim();
  console.log("Nombre de amigo ingresado: " + nombreAmigo);
  if (validarNombre(nombreAmigo)) {
    console.log("El nombre de amigo ingresado es válido: " + nombreAmigo);
    nombreAmigo = capitalizarPrimeraLetra(nombreAmigo);
    agregarListaAmigos(nombreAmigo);
  }

  limpiarCampoInput();
}

// Función para obtener elemento HTML por ID

function obtenerElementoHTMLPorId(id) {
  return document.getElementById(id);
}

// Función para validar el nombre del amigo

function validarNombre(nombreAmigo) {
  if (
    nombreAmigo === "" ||
    nombreAmigo.length === 0 ||
    nombreAmigo === null ||
    nombreAmigo === undefined
  ) {
    alert(
      "Por favor ingrese un nombre válido. El nombre de amigo ingresado no debe estar vacío, nulo o indefinido"
    );
    return false;
  }

  if (!regexNombreUsuario.test(nombreAmigo)) {
    alert(
      "Por favor ingrese un nombre válido. El nombre de usuario solo debe contener letras."
    );
    return false;
  }

  return true;
}

// Función para capitalizar la primera letra del nombre

function capitalizarPrimeraLetra(cadena) {
  if (!cadena) return "";
  return cadena.charAt(0).toUpperCase() + cadena.slice(1);
}

// Función para limpiar el campo de input

function limpiarCampoInput() {
  obtenerElementoHTMLPorId("amigo").value = "";
  obtenerElementoHTMLPorId("amigo").focus();
  console.log("Campo de nombre de amigo limpiado y enfocado en el input.");
}

// Función para agregar amigo a la lista

function agregarListaAmigos(nombreAmigo) {
  if (validaAmigosRepetidos(nombreAmigo)) {
    return;
  } else {
    arrayAmigos.push(nombreAmigo);
    actualizarListaAmigos();
  }
}

// Función para validar amigos repetidos

function validaAmigosRepetidos(nombreAmigo) {
  if (arrayAmigos.includes(nombreAmigo)) {
    alert(
      "El amigo ya está en la lista. Por favor ingrese un nombre diferente."
    );
    return true;
  } else {
    return false;
  }
}

// Función para actualizar la lista de amigos en el HTML

function actualizarListaAmigos() {
  const listaAmigos = obtenerElementoHTMLPorId("listaAmigos");
  listaAmigos.innerHTML = "";

  numeroAmigos = arrayAmigos.length;

  for (let i = 0; i < numeroAmigos; i++) {
    const nuevoAmigo = document.createElement("li");
    nuevoAmigo.textContent = arrayAmigos[i];
    listaAmigos.appendChild(nuevoAmigo);
    console.log("Amigo agregado a la lista: " + arrayAmigos[i]);
  }
}

// Función para sortear un amigo secreto

function sortearAmigo() {
  if (numeroAmigos < 2) {
    alert(
      "Debe haber al menos dos amigos en la lista para realizar el sorteo."
    );
    return;
  } else {
    const indiceSorteado = Math.floor(Math.random() * numeroAmigos);
    const amigoSorteado = arrayAmigos[indiceSorteado];
    const resultadoSorteo = obtenerElementoHTMLPorId("resultado");
    resultadoSorteo.innerHTML = `El amigo secreto sorteado es: <b>${amigoSorteado}</b>`;
    console.log("Amigo sorteado: " + amigoSorteado);
    reiniciarLista();
    return;
  }
}

// Función para reiniciar la lista de amigos

function reiniciarLista() {
  arrayAmigos = [];
  numeroAmigos = arrayAmigos.length;
  obtenerElementoHTMLPorId("listaAmigos").innerHTML = "";
  console.log("Lista de amigos reiniciada.");
}
