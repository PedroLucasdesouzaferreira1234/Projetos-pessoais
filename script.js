let palavras = ["CASA", "BOLA", "GATO", "SOL", "LIVRO"];

let palavraAtual = "";

// Ir para tela de exercício
function irParaExercicio() {

    document
        .getElementById("tela-inicial")
        .classList.remove("ativa");

    document
        .getElementById("tela-exercicio")
        .classList.add("ativa");

    novaRodada();
}

// Voltar para tela inicial
function voltarInicio() {

    document
        .getElementById("tela-exercicio")
        .classList.remove("ativa");

    document
        .getElementById("tela-inicial")
        .classList.add("ativa");
}

// Criar nova rodada
function novaRodada() {

    let indice =
        Math.floor(Math.random() * palavras.length);

    palavraAtual = palavras[indice];

    document
        .getElementById("palavra")
        .innerText = palavraAtual;

    document
        .getElementById("palavra")
        .style.display = "block";

    document
        .getElementById("pergunta")
        .classList.add("escondido");
}

// Mostrar pergunta
function mostrarPergunta() {

    document
        .getElementById("palavra")
        .style.display = "none";

    document
        .getElementById("pergunta")
        .classList.remove("escondido");

    let botoes =
        document.querySelectorAll("#pergunta button");

    let opcoes = [palavraAtual];

    // Criar opções diferentes
    while (opcoes.length < 3) {

        let palavraAleatoria =
            palavras[Math.floor(Math.random() * palavras.length)];

        if (!opcoes.includes(palavraAleatoria)) {
            opcoes.push(palavraAleatoria);
        }
    }

    // Embaralhar opções
    opcoes.sort(() => Math.random() - 0.5);

    // Colocar opções nos botões
    for (let i = 0; i < botoes.length; i++) {

        botoes[i].innerText = opcoes[i];

        botoes[i].setAttribute(
            "onclick",
            `verificarResposta('${opcoes[i]}')`
        );
    }
}

// Verificar resposta
function verificarResposta(resposta) {

    if (resposta === palavraAtual) {

        novaRodada();

    } else {

        alert(
            "Tudo bem! Vamos voltar ao início e tentar novamente 💙"
        );

        voltarInicio();
    }
}