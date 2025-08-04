let listaAmigos = [];
const inputAmigo = document.getElementById("amigo");
const ulList = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");

//se llama la funcion agregar amigo
function agregarAmigo() {
  //se guarda el valor del input eliminando espacios en los extremos
  const nombreAmigo = inputAmigo.value.trim();
  //se verifica si la lista de amigos esta vacia
  if (!ulList.innerHTML) {
    ulResultado.innerHTML = "";
  }
  //se verifica si el input esta vacio
  if (nombreAmigo == "") {
    alert("Por favor ingrese un nombre Valido");
    return;
  } else {
    //se crea li
    const li = document.createElement("li");
    li.textContent = nombreAmigo;
    ulList.appendChild(li);

    listaAmigos.push(nombreAmigo);
    limpiar();
  }
}

//se limpia input y se le da el foco
function limpiar() {
  inputAmigo.value = "";
  inputAmigo.focus();
}

//se resetea la lista
function reset() {
  ulList.innerHTML = "";
  listaAmigos = [];
}
//se llama la funcion sortearAmigo
function sortearAmigo() {
  //si la lista de amigos esta vacia
  if (!!ulResultado.innerHTML || !ulList.innerHTML) {
    alert("Ya sorteaste tu amigo o no has ingresado amigos");
    return;
  }

  let amigoRandom = listaAmigos[Math.floor(Math.random() * listaAmigos.length)];

  const liResultado = document.createElement("li");
  liResultado.textContent = `El amigo secreto sorteado es: ${amigoRandom}`;
  ulResultado.appendChild(liResultado);
  inputAmigo.focus();
  reset();
}
