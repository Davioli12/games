async function carregarJogos() {
    try {
        // Faz requisição do arquivo JSON
        const response = await fetch("/games-data/games.json");

        // Converte para objeto JS
        const jogos = await response.json();

        return jogos;

    } catch (erro) {
        console.error("Erro ao carregar jogos:", erro);
    }
}

async function mostrarJogos() {
    const container = document.getElementById("games-list");

    const jogos = await carregarJogos();

    // Limpa antes
    container.innerHTML = "";

    // Percorre cada jogo
    jogos.forEach(jogo => {

        // Cria elemento HTML
        const card = document.createElement("div");
        card.classList.add("game-item");

        // Conteúdo do card
        card.innerHTML = `
            <h2>${jogo.nome}</h2>
            <p>${jogo.descricao}</p>
            <small>Versão: ${jogo.versao}</small><br>
            <small>Criador: ${jogo.criador}</small><br>
            <a href="${jogo.rota}">Jogar</a>
        `;

        container.appendChild(card);
    });
}

// Executa ao carregar página
mostrarJogos();