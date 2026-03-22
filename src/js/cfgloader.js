async function carregarCFG() {
    try {
        // Faz requisição do arquivo JSON
        const response = await fetch("/src/cfg/config.json");

        // Converte para objeto JS
        const jogos = await response.json();

        return jogos;

    } catch (erro) {
        console.error("Erro ao carregar Configurações:", erro);
    }
}

async function mostrarConfiguracoes() {
    const container = document.getElementById("cfgloader");

    const data = await carregarCFG();

    container.innerHTML = `
        <div class="cfg-item">
            <p>Versão: ${data.version}</p>
            <p>Rota dos jogos: ~/${data["Games-Path"]}/</p>
        </div>
    `;
}

// Executa ao carregar página
mostrarConfiguracoes();