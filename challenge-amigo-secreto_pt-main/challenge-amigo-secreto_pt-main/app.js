//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let nomeDosAmigos = [];

function adicionarAmigo() {
    let nomes = document.querySelector('#amigo').value;

    if (nomes === '') {
        alert('Por favor, insira um nome.');
    } else {
        nomeDosAmigos.push(nomes);
        atualizarLista();
        limparCampo();
    }
}

function limparCampo() {
    let nomes = document.querySelector('#amigo');
    nomes.value = '';
}

function atualizarLista() {
    let lista = document.querySelector('#listaAmigos');
    lista.innerHTML = '';

    nomeDosAmigos.forEach((nome) => {
        let item = document.createElement('li');
        item.textContent = nome;
        lista.appendChild(item);
    });
}

function sortearAmigo() {
    if (nomeDosAmigos.length === 0) {
        alert('Nenhum nome foi adicionado à lista.');
        return;
    }

    let indiceSorteado = Math.floor(Math.random() * nomeDosAmigos.length);
    let amigoSorteado = nomeDosAmigos[indiceSorteado];
    let resultado = document.querySelector('#resultado');
    resultado.innerHTML = `<li>O Amigo sorteado foi: <strong>${amigoSorteado}</strong></li>`;
}