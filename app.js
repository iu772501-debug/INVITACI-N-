const eventDate = new Date("2026-12-12T19:00:00-04:00");
const $ = (id) => document.getElementById(id);

$("openInvite").addEventListener("click", () => {
  $("envelope").classList.add("open");
  $("openInvite").textContent = "♡  Invitación abierta";
  setTimeout(() => document.querySelector("#carta").scrollIntoView({behavior:"smooth"}), 450);
});
document.querySelectorAll("[data-scroll]").forEach(btn => btn.addEventListener("click", () => document.querySelector(btn.dataset.scroll).scrollIntoView({behavior:"smooth"})));

function updateCountdown(){
  let diff = eventDate.getTime() - Date.now();
  if(diff <= 0){ $("countdown").innerHTML = "<p>¡Llegó el gran día! Gracias por celebrar conmigo.</p>"; return; }
  const days = Math.floor(diff/86400000); diff %= 86400000;
  const hours = Math.floor(diff/3600000); diff %= 3600000;
  const minutes = Math.floor(diff/60000); const seconds = Math.floor((diff%60000)/1000);
  $("days").textContent=days; $("hours").textContent=String(hours).padStart(2,"0");
  $("minutes").textContent=String(minutes).padStart(2,"0"); $("seconds").textContent=String(seconds).padStart(2,"0");
}
updateCountdown(); setInterval(updateCountdown,1000);

// Carrusel demostrativo: puedes reemplazar estas imágenes por las fotografías reales.
const photos = ["img/foto-demo.jpg","img/referencia-completa.png","img/foto-demo.jpg"];
let current = 0;
function showPhoto(i){current=(i+photos.length)%photos.length;$("galleryPhoto").src=photos[current];document.querySelectorAll(".dot").forEach((d,n)=>d.classList.toggle("active",n===current));}
$("prevPhoto").addEventListener("click",()=>showPhoto(current-1));
$("nextPhoto").addEventListener("click",()=>showPhoto(current+1));
document.querySelectorAll(".dot").forEach((d,i)=>d.addEventListener("click",()=>showPhoto(i)));

$("rsvpForm").addEventListener("submit",(e)=>{
  e.preventDefault();
  const name=$("guestName").value.trim();
  const attendance=document.querySelector('input[name="attendance"]:checked')?.value;
  if(!name||!attendance){alert("Completa tu nombre y confirma si podrás asistir.");return;}
  const guests=$("guests").value;
  const message=$("message").value.trim();
  const text=`Hola, soy ${name}. ${attendance}. Acompañantes: ${guests}. ${message ? "Mensaje: "+message : ""}`;
  // Cambia el número por el WhatsApp del anfitrión, con código de país y sin + ni espacios.
  const whatsappNumber = "59170000000";
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,"_blank");
});

