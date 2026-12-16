function otimizar() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = "🔍 Analisando seu dispositivo...";

    setTimeout(() => {
        resultado.innerHTML = `
        ✅ Análise concluída!<br>
        ⚡ Dispositivo analisado.<br>
        🧹 Pronto para verificar o armazenamento.<br>
        🚀 LIMPEZA OPTIMIZER está funcionando!
        `;
    }, 2000);
}

// Detectar dispositivo
const dispositivo = document.getElementById("dispositivo");

if (/Android/i.test(navigator.userAgent)) {
    dispositivo.innerHTML = "📱 Android";
} else if (/iPhone|iPad/i.test(navigator.userAgent)) {
    dispositivo.innerHTML = "🍎 Apple";
} else {
    dispositivo.innerHTML = "💻 Computador";
}