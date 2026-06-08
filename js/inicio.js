document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     TARJETAS "VER MÁS"
  ========================= */

  const toggleButtons = document.querySelectorAll(".toggle-btn");

  toggleButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const details = button.nextElementSibling;
      const isOpen = details.classList.contains("show");

      // Cerrar todas las tarjetas
      document.querySelectorAll(".details").forEach((item) => {
        item.classList.remove("show");
      });

      // Reiniciar atributos aria
      toggleButtons.forEach((btn) => {
        btn.setAttribute("aria-expanded", "false");
      });

      // Abrir solo la tarjeta seleccionada
      if (!isOpen) {
        details.classList.add("show");
        button.setAttribute("aria-expanded", "true");
      }

    });

  });

  /* =========================
     CARRUSEL TESTIMONIOS
  ========================= */

  const testimonials = document.querySelectorAll(".testimonial");

  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");

  let currentIndex = 0;

  // Mostrar testimonio actual
  function updateTestimonials() {

    testimonials.forEach((testimonial, index) => {

      testimonial.classList.toggle(
        "active",
        index === currentIndex
      );

    });

  }

  // Siguiente testimonio
  nextBtn.addEventListener("click", () => {

    currentIndex =
      (currentIndex + 1) % testimonials.length;

    updateTestimonials();

  });

  // Testimonio anterior
  prevBtn.addEventListener("click", () => {

    currentIndex =
      (currentIndex - 1 + testimonials.length)
      % testimonials.length;

    updateTestimonials();

  });

  // Auto carrusel opcional
  setInterval(() => {

    currentIndex =
      (currentIndex + 1) % testimonials.length;

    updateTestimonials();

  }, 7000);

  // Inicialización
  updateTestimonials();

});