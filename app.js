let amigos = [];

function agregarAmigo() {
    const input = document.getElementById("nombreAmigo");
    const nombre = input.value.trim();

    if(nombre === "") {
        alert("⚠️ Por favor, inserte un nombre.");
        return;
    }

    amigos.push(nombre);
    input.value = "";

    mostrarLista();
}

function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for(let i = 0; i < amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = amigos[i];
        li.classList.add("amigo-item");
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    if(amigos.length === 0) {
        alert("⚠️ No hay amigos en la lista.");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `🎉 El amigo secreto es: <b>${amigos[indice]}</b>`;
    resultado.classList.add("resultado-anim");
    setTimeout(() => {
        resultado.classList.remove("resultado-anim");
    }, 1000);
}

document.querySelector(".button-add").addEventListener("click", agregarAmigo);
document.querySelector(".button-draw").addEventListener("click", sortearAmigo);
