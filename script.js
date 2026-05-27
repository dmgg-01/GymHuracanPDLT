document.addEventListener("DOMContentLoaded", () => {

  // LOADER
  window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
      loader.style.transition = "0.6s ease";
      loader.style.opacity = "0";

      setTimeout(() => {
        loader.remove();
      }, 600);
    }
  });
  
  // Toggle menú móvil
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Animaciones al hacer scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  // Observa secciones generales
  document.querySelectorAll('.section, .trainer, .contact-card, .testimonial')
  .forEach(el => observer.observe(el));

  // Observa las cards de servicios agrupadas
  document.querySelectorAll('.card.bg').forEach(card => {
    observer.observe(card);
  });

  document.querySelectorAll(".trainer").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      card.style.setProperty("--x", `${x}%`);
      card.style.setProperty("--y", `${y}%`);
    });
  });

  // Tabs de horarios
  const tabs = document.querySelectorAll('.tab');
  const dias = document.querySelectorAll('.horario-dia');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // quitar active de tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // mostrar el panel correspondiente
      const dia = tab.getAttribute('data-dia');
      dias.forEach(d => {
        d.classList.remove('active');
        if (d.id === dia) {
          d.classList.add('active');
        }
      });
    });
  });

  // barra de frases motivacionales
  const frases = [
    "💪 DISCIPLINA • PROGRESO • FUERZA •",
    "🔥 ENTRENÁ HOY, SUPERATE MAÑANA •",
    "⚡ TU MEJOR VERSIÓN EMPIEZA ACÁ •",
    "🏋️ SIN EXCUSAS, SOLO RESULTADOS •"
  ];

  const container = document.getElementById("marquee-content");

  // duplicamos contenido para loop infinito sin cortes
  function renderMarquee() {
    container.innerHTML = "";

    // repetimos varias veces para que nunca “corte”
    for (let i = 0; i < 10; i++) {
      const span = document.createElement("span");
      span.textContent = frases[i % frases.length];
      container.appendChild(span);
    }
  }

  renderMarquee();


});
