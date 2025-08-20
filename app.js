let amigos = [];

function adicionarAmigo() {
  let input = document.getElementById("amigo");
  let nome = input.value.trim();

  if (nome === "") {
    alert("Por favor, insira um nome.");
    return;
  }

  amigos.push(nome);
  input.value = "";
  atualizarLista();
}

function atualizarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";
  for (let i = 0; i < amigos.length; i++) {
    let item = document.createElement("li");
    item.textContent = amigos[i];
    lista.appendChild(item);
  }
}

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Amigo Secreto');
    exibirTextoNaTela('h2', 'Digite o nome dos seus amigos');
}


function sortearAmigo() {
  if (amigos.length === 0) {
    exibirTextoNaTela('h2','insira um nome válido');
    return;
  }
  let indice = Math.floor(Math.random() * amigos.length);
  let sorteado = amigos[indice];

  let resultado = document.getElementById("resultado");
  resultado.innerHTML = ""; // Limpa resultado anterior
  let li = document.createElement("li");
  li.innerHTML = `<b>O amigo sorteado foi: ${sorteado}</b>`;
  resultado.appendChild(li);
}
