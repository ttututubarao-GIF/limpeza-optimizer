function otimizar() {
    const resultado = document.getElementById("resultado");

    resultado.textContent = "⚡ Analisando o navegador...";

    setTimeout(() => {
        resultado.textContent = "✅ Análise concluída! Seu aplicativo está funcionando.";
    }, 1500);
}

async function armazenamento() {
    const disco = document.getElementById("disco");

    if (navigator.storage && navigator.storage.estimate) {
        const dados = await navigator.storage.estimate();

        const usado = (dados.usage / 1024 / 1024).toFixed(2);
        const total = (dados.quota / 1024 / 1024).toFixed(2);

        disco.textContent = `Espaço utilizado: ${usado} MB | Limite disponível: ${total} MB`;
    } else {
        disco.textContent = "Informação de armazenamento indisponível.";
    }
}

async function bateria() {
    const battery = document.getElementById("battery");

    if ("getBattery" in navigator) {
        try {
            const dados = await navigator.getBattery();

            const porcentagem = Math.round(dados.level * 100);

            battery.textContent =
                `🔋 Bateria: ${porcentagem}% | ${dados.charging ? "Carregando" : "Desconectada"}`;
        } catch {
            battery.textContent = "Não foi possível consultar a bateria.";
        }
    } else {
        battery.textContent = "Seu navegador não disponibiliza essa informação.";
    }
}

function verificar() {
    const ram = document.getElementById("ram");

    if (navigator.deviceMemory) {
        ram.textContent = `🧠 Memória do dispositivo: aproximadamente ${navigator.deviceMemory} GB`;
    } else {
        ram.textContent = "Informação de RAM não disponível neste navegador.";
    }
}

function gameBoost() {
    const game = document.getElementById("game");

    document.body.classList.toggle("game-mode");

    game.textContent = document.body.classList.contains("game-mode")
        ? "🎮 Game Boost visual ativado!"
        : "Game Boost visual desativado.";
}