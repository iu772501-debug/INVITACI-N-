const openButton = document.getElementById("openInvitation");
const scene = document.getElementById("envelopeScene");
openButton.addEventListener("click", function (event) {
  // Animación breve y luego navega a la invitación completa.
  event.preventDefault();
  scene.classList.add("opening");
  openButton.classList.add("is-opening");
  window.setTimeout(() => { window.location.href = openButton.href; }, 650);
});
