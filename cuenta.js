
document.addEventListener("DOMContentLoaded", function () {

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");
    const countdown = document.getElementById("countdown");

    if (!days || !hours || !minutes || !seconds || !countdown) {
        console.error("No se encontraron los elementos del contador.");
        return;
    }

    function obtenerEvento() {
        const ahora = new Date();
        const evento = new Date(ahora);

        let diasHastaSabado = (6 - ahora.getDay() + 7) % 7;

        evento.setDate(ahora.getDate() + diasHastaSabado);
        evento.setHours(16, 0, 0, 0);

        if (evento <= ahora) {
            evento.setDate(evento.getDate() + 7);
        }

        return evento;
    }

    const fechaEvento = obtenerEvento();

    function actualizarCuenta() {
        const diferencia = fechaEvento - Date.now();

        if (diferencia <= 0) {
            countdown.innerHTML = "<p>¡Llegó el gran día!</p>";
            clearInterval(intervalo);
            return;
        }

        const dias = Math.floor(diferencia / 86400000);
        const horas = Math.floor((diferencia % 86400000) / 3600000);
        const minutos = Math.floor((diferencia % 3600000) / 60000);
        const segundos = Math.floor((diferencia % 60000) / 1000);

        days.textContent = dias;
        hours.textContent = String(horas).padStart(2, "0");
        minutes.textContent = String(minutos).padStart(2, "0");
        seconds.textContent = String(segundos).padStart(2, "0");
    }

    let intervalo;
    actualizarCuenta();
    intervalo = setInterval(actualizarCuenta, 1000);

});
