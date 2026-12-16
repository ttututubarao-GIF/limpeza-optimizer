function otimizar() {
    const resultado = document.getElementById("resultado");

    resultado.innerText = "⚡ Analisando...";

    setTimeout(() => {
        resultado.innerText = "✅ Análise concluída!";
    }, 2000);
}

function verificar() {
    const ram = document.getElementById("ram");

    if (navigator.deviceMemory) {
        ram.innerText = "RAM aproximada: " + navigator.deviceMemory + " GB";
    } else {
        ram.innerText = "RAM não disponível no navegador.";
    }
}

function gameBoost() {
    document.getElementById("game").innerText =
        "🎮 Game Boost visual ativado!";
}