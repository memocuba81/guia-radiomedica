document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     INFORMACIÓN EQUIPOS
  ========================= */

  const equiposInfo = {

    "Acelerador Lineal": {
      descripcion:
        "Utilizado para tratamientos de radioterapia de alta precisión.",

      especificaciones:
        "• Energía: 6-18 MV\n• Tecnología IMRT/IGRT\n• Control digital del haz",

      usoClinico:
        "Tratamiento de tumores malignos en cabeza, cuello, mama, próstata y pulmón.",

      enlace:
        "https://es.wikipedia.org/wiki/Acelerador_lineal_médico"
    },

    "Sistema de Braquiterapia": {
      descripcion:
        "Técnica de radioterapia interna donde las fuentes radiactivas se colocan dentro o cerca del tumor.",

      especificaciones:
        "• HDR y LDR\n• Aplicaciones en próstata, cuello uterino y mama",

      usoClinico:
        "Permite administrar dosis altas directamente en el tumor.",

      enlace:
        "https://es.wikipedia.org/wiki/Braquiterapia"
    },

    "Resonancia Magnética": {
      descripcion:
        "Técnica de imagen médica que utiliza campos magnéticos.",

      especificaciones:
        "• RM funcional\n• Angio-RM\n• No usa radiación ionizante",

      usoClinico:
        "Diagnóstico neurológico, musculoesquelético y cardiovascular.",

      enlace:
        "https://es.wikipedia.org/wiki/Resonancia_magn%C3%A9tica"
    },

    "Tomografía Computarizada (TAC)": {
      descripcion:
        "Exploración mediante rayos X y procesamiento digital.",

      especificaciones:
        "• Imágenes 3D\n• Uso de contraste",

      usoClinico:
        "Detección de tumores y patologías internas.",

      enlace:
        "https://es.wikipedia.org/wiki/Tomograf%C3%ADa_computarizada"
    },

    "Gamma Cámara": {
      descripcion:
        "Equipo de medicina nuclear para estudios gammagráficos.",

      especificaciones:
        "• Uso de radionúclidos\n• Gammagrafía",

      usoClinico:
        "Evaluación renal, cardíaca y tiroidea.",

      enlace:
        "https://es.wikipedia.org/wiki/C%C3%A1mara_gamma"
    },

    "PET-CT": {
      descripcion:
        "Combina PET y TAC para estudios avanzados.",

      especificaciones:
        "• Oncología\n• Neurología\n• Cardiología",

      usoClinico:
        "Detección temprana de actividad tumoral.",

      enlace:
        "https://es.wikipedia.org/wiki/Tomograf%C3%ADa_por_emisi%C3%B3n_de_positrones"
    }

  };

  /* =========================
     MODAL
  ========================= */

  const infoButtons =
    document.querySelectorAll(".info-btn");

  const modal =
    document.createElement("div");

  modal.classList.add("modal");

  document.body.appendChild(modal);

  infoButtons.forEach((button) => {

    button.addEventListener("click", (event) => {

      const equipoCard =
        event.target.closest(".equipo-card");

      const equipoNombre =
        equipoCard.querySelector("h3").textContent;

      const equipoImagen =
        equipoCard.querySelector("img").src;

      const equipo =
        equiposInfo[equipoNombre];

      if (!equipo) return;

      modal.innerHTML = `
        <div class="modal-content">

          <span class="close-btn">&times;</span>

          <img
            src="${equipoImagen}"
            alt="${equipoNombre}"
          >

          <h2>${equipoNombre}</h2>

          <p>
            <strong>Descripción:</strong>
            ${equipo.descripcion}
          </p>

          <p>
            <strong>Especificaciones:</strong><br>
            ${equipo.especificaciones.replace(/\n/g, "<br>")}
          </p>

          <p>
            <strong>Uso clínico:</strong>
            ${equipo.usoClinico}
          </p>

          <p>
            <a
              href="${equipo.enlace}"
              target="_blank"
            >
              🔗 Más información
            </a>
          </p>

        </div>
      `;

      modal.style.display = "flex";

      document.body.style.overflow = "hidden";

      /* CERRAR MODAL */

      const closeBtn =
        modal.querySelector(".close-btn");

      closeBtn.addEventListener("click", closeModal);

    });

  });

  /* =========================
     CERRAR MODAL
  ========================= */

  function closeModal() {

    modal.style.display = "none";

    document.body.style.overflow = "auto";

  }

  /* CERRAR FUERA */

  window.addEventListener("click", (event) => {

    if (event.target === modal) {
      closeModal();
    }

  });

  /* CERRAR ESC */

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      closeModal();
    }

  });

  /* =========================
     ACORDEÓN
  ========================= */

  const acordeonBtns =
    document.querySelectorAll(".btn-acordeon");

  acordeonBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

      const submenu =
        btn.nextElementSibling;

      submenu.classList.toggle("active");

    });

  });

  /* =========================
     BUSCADOR
  ========================= */

  const buscador =
    document.getElementById("buscador");

  buscador.addEventListener("input", () => {

    const termino =
      buscador.value.toLowerCase();

    const listas =
      document.querySelectorAll(".submenu li");

    listas.forEach((li) => {

      const texto =
        li.textContent.toLowerCase();

      li.style.display =
        texto.includes(termino)
          ? "block"
          : "none";

    });

  });

});