
document.addEventListener("DOMContentLoaded", function () {

    const music = document.getElementById("music");
    const musicToggle = document.getElementById("musicToggle");

    if (!music || !musicToggle) {
        console.error("No se encontró el reproductor de música en HTML.");
        return;
    }

    musicToggle.addEventListener("click", async function () {

        try {

            if (music.paused) {

                await music.play();

                musicToggle.textContent = "Ⅱ";
                musicToggle.setAttribute("aria-label", "Pausar música");

            } else {

                music.pause();

                musicToggle.textContent = "♫";
                musicToggle.setAttribute("aria-label", "Activar música");

            }

        } catch (error) {

            console.error("Error al reproducir:", error);
            alert("No se pudo reproducir la música. Revisa MUSICA.mp3.");

        }

    });

    music.addEventListener("ended", function () {
        musicToggle.textContent = "♫";
    });

});
