
document.addEventListener("DOMContentLoaded", () => {

    const letter = document.getElementById("letter");

    const openButton = document.getElementById("openInvitation");

    const scene = document.getElementById("letterScene");

    // ABRIR CARTA
    if (openButton && letter) {

        openButton.addEventListener("click", function(event) {

            event.preventDefault();

            // Evitar doble clic
            if (openButton.classList.contains("is-opening")) {
                return;
            }

            openButton.classList.add("is-opening");

            letter.classList.add("open");

            openButton.innerHTML = `
                <span>✧</span>
                <span>Abriendo invitación...</span>
                <span>→</span>
            `;

            // Ir a la invitación después de la animación
            setTimeout(() => {

                window.location.href = "invitacion.html";

            }, 1100);

        });

    }


    // MOVIMIENTO SUAVE DE LA CARTA CON EL MOUSE
    if (
        scene &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {

        scene.addEventListener("pointermove", function(event) {

            const rect = scene.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;

            const y = (event.clientY - rect.top) / rect.height - 0.5;

            scene.style.transform = `
                rotateY(${x * 5}deg)
                rotateX(${-y * 4}deg)
            `;

        });

        scene.addEventListener("pointerleave", function() {

            scene.style.transform = "";

        });

    }

});
