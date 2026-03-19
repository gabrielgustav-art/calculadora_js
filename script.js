function mudarCor() {
    const corpo = document.body;

    if (corpo.style.backgroundColor === 'black' || corpo.style.backgroundColor === '') {
        corpo.style.backgroundColor = 'white';
    } else {
        corpo.style.backgroundColor = 'black';
    }
}

function digitar(valor) {
    const visor = document.getElementById('visor');
    visor.value += valor;
}

function limpar() {
    const visor = document.getElementById('visor');
    visor.value = '';
}

function calcular(...callbacks) {
    const visor = document.getElementById('visor');
    const expressao = visor.value.replaceAll('X', '*').replaceAll('÷', '/');

    if (!expressao) return;

    try {
        const resultado = eval(expressao);

        if (!isFinite(resultado)) throw new Error();

        callbacks.forEach(cb => {
            if (typeof cb === 'function') cb(resultado);
        });

    } catch {
        visor.value = 'Erro';
        visor.classList.add('is-invalid');
        setTimeout(() => visor.classList.remove('is-invalid'), 500);
    }
}

function mostrar(resultado) {
    const visor = document.getElementById('visor');
    visor.value = Number.isInteger(resultado) ? resultado : resultado.toFixed(4);
}

function historico(resultado) {
    console.log("Cálculo realizado:", resultado);
}

function animar(resultado) {
    const visor = document.getElementById('visor');
    visor.style.transition = "0.2s";
    visor.style.backgroundColor = "#d4edda";
    setTimeout(() => {
        visor.style.backgroundColor = "";
    }, 300);
}

function falar(resultado) {
    if ('speechSynthesis' in window) {
        const msg = new SpeechSynthesisUtterance("O resultado é " + resultado);
        window.speechSynthesis.speak(msg);
    }
}