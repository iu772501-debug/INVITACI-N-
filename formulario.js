
const URL_SCRIPT = "https://script.google.com/a/macros/est.umss.edu/s/AKfycby4-yhgrKM_6es7BBxUBQZOGp_Q3nUr6eFo7pSVqPpi5idQYmoet5YOUVmqncjQFh-Zkg/exec";

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formAsistencia");
    const respuesta = document.getElementById("respuesta");
    const boton = document.getElementById("btnEnviar");

    if (!formulario) {
        console.error("No se encontró el formulario");
        return;
    }

    formulario.addEventListener("submit", async function (e) {

        e.preventDefault();

        if (!formulario.reportValidity()) return;

        boton.disabled = true;
        boton.textContent = "Enviando...";

        respuesta.textContent = "";

        const datos = new FormData(formulario);

        try {

            await fetch(URL_SCRIPT, {
                method: "POST",
                mode: "no-cors",
                body: new URLSearchParams(datos)
            });

            respuesta.textContent =
                "¡Gracias! Tu respuesta ha sido enviada.";

            formulario.reset();

        } catch (error) {

            console.error("Error:", error);

            respuesta.textContent =
                "No se pudo enviar. Intenta nuevamente.";

        } finally {

            boton.disabled = false;
            boton.textContent = "➤ Confirmar asistencia";

        }

    });

});
