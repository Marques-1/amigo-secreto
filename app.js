// Lista para armazenar os amigos
let amigos = [];

// Adicionar amigo
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Por favor, digite um nome válido!");
        return;
    }

    if (amigos.includes(nome)) {
        alert("Esse nome já foi adicionado!");
        return;
    }

    amigos.push(nome);
    atualizarLista();
    input.value = "";
}

// Atualizar lista com botões de remover
function atualizarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = "";

    amigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.textContent = amigo;

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "❌";
        btnRemover.classList.add("remove-btn");
        btnRemover.onclick = () => removerAmigo(index);

        li.appendChild(btnRemover);
        ul.appendChild(li);
    });
}

// Remover amigo da lista
function removerAmigo(index) {
    amigos.splice(index, 1);
    atualizarLista();
}

// Sorteio completo (cada um tira outro, sem se sortear)
function sortearAmigos() {
    if (amigos.length < 2) {
        alert("Adicione pelo menos dois amigos para sortear!");
        return;
    }

    let sorteados = [...amigos];
    let resultadoFinal = [];

    // Algoritmo para garantir que ninguém tire a si mesmo
    for (let i = 0; i < amigos.length; i++) {
        let possiveis = sorteados.filter(nome => nome !== amigos[i]);
        if (possiveis.length === 0) {
            return sortearAmigos(); // recomeça para evitar conflito
        }
        let escolhido = possiveis[Math.floor(Math.random() * possiveis.length)];
        resultadoFinal.push(`${amigos[i]} → ${escolhido}`);
        sorteados.splice(sorteados.indexOf(escolhido), 1);
    }

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
    resultadoFinal.forEach(par => {
        const li = document.createElement("li");
        li.textContent = par;
        resultado.appendChild(li);
    });
}