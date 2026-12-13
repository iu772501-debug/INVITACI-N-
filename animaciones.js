// Animación discreta de aparición de las secciones al desplazarse.
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.seccion');

  if (!('IntersectionObserver' in window)) {
    sections.forEach(section => section.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(section => {
    section.classList.add('preparada');
    observer.observe(section);
  });
});
