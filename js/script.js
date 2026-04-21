const hoursDisplay = document.getElementById('hours');
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const btnStart = document.getElementById('start');
const btnPause = document.getElementById('pause');
const btnReset = document.getElementById('reset');

let timerTimeout;

// ... (mantenha as variáveis lá de cima como estão)

function countdown() {
    timerTimeout = setTimeout(function () {
        // Agora pegamos o .value (valor do campo) e não o .textContent
        let h = Number(hoursDisplay.value);
        let m = Number(minutesDisplay.value);
        let s = Number(secondsDisplay.value);

        if (h <= 0 && m <= 0 && s <= 0) {
            alert("Tempo esgotado!");
            return;
        }

        if (s <= 0) {
            s = 60;
            if (m <= 0) {
                m = 60;
                h--;
            }
            m--;
        }
        s--;

        // Devolvemos os valores formatados para os campos de input
        hoursDisplay.value = String(h).padStart(2, "0");
        minutesDisplay.value = String(m).padStart(2, "0");
        secondsDisplay.value = String(s).padStart(2, "0");

        countdown();
    }, 1000);
}

btnStart.addEventListener('click', function () {
    // Bloqueia a edição enquanto o timer corre
    hoursDisplay.readOnly = true;
    minutesDisplay.readOnly = true;
    secondsDisplay.readOnly = true;

    countdown();
});

btnReset.addEventListener('click', function () {
    clearTimeout(timerTimeout);
    hoursDisplay.readOnly = false;
    minutesDisplay.readOnly = false;
    secondsDisplay.readOnly = false;

    // Volta para o padrão ou deixa como o usuário preferir
    hoursDisplay.value = "00";
    minutesDisplay.value = "00";
    secondsDisplay.value = "00";
});

btnPause.addEventListener('click', function () {
    clearTimeout(timerTimeout);
});