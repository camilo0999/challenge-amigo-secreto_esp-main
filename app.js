// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

const listaAmigos = [];
const listaHTML = document.getElementById("listaAmigos");
const resultadoHTML = document.getElementById("resultado");

function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor ingresa un nombre válido.");
    return;
  }

  if (listaAmigos.includes(nombre)) {
    alert("Este nombre ya fue añadido.");
    return;
  }

  listaAmigos.push(nombre);
  mostrarLista();
  input.value = "";
  input.focus();
}

function mostrarLista() {
  listaHTML.innerHTML = "";
  listaAmigos.forEach((nombre) => {
    const li = document.createElement("li");
    li.textContent = nombre;
    listaHTML.appendChild(li);
  });
}

function sortearAmigo() {
  if (listaAmigos.length < 2) {
    alert("Debes ingresar al menos 2 nombres para sortear.");
    return;
  }

  let asignaciones = [...listaAmigos];
  let exitoso = false;

  for (let i = 0; i < 100; i++) {
    asignaciones = mezclarArray([...listaAmigos]);
    exitoso = listaAmigos.every((nombre, idx) => nombre !== asignaciones[idx]);
    if (exitoso) break;
  }

  if (!exitoso) {
    alert("No se pudo generar un sorteo válido. Intenta nuevamente.");
    return;
  }

  resultadoHTML.innerHTML = "";
  listaAmigos.forEach((nombre, idx) => {
    const li = document.createElement("li");
    li.textContent = `${nombre} → ${asignaciones[idx]}`;
    resultadoHTML.appendChild(li);
  });
}

function mezclarArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
