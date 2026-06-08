document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     NAVBAR
  ========================= */

  fetch("components/navbar.html")

    .then(response => response.text())

    .then(data => {

      document.getElementById(
        "navbar-placeholder"
      ).innerHTML = data;

      initializeLanguage();

      /* =========================
   DARK MODE
========================= */

const themeButton =

  document.getElementById(
    "theme-toggle"
  );

if (themeButton) {

  const savedTheme =

    localStorage.getItem(
      "theme"
    );

  if (

    savedTheme === "dark"

  ) {

    document.body.classList.add(
      "dark-mode"
    );

    themeButton.textContent =
      "☀️";
  }

  themeButton.addEventListener(
    "click",
    () => {

      document.body.classList.toggle(
        "dark-mode"
      );

      const darkActive =

        document.body.classList.contains(
          "dark-mode"
        );

      themeButton.textContent =

        darkActive
        ? "☀️"
        : "🌙";

      localStorage.setItem(

        "theme",

        darkActive
        ? "dark"
        : "light"

      );

    }
  );

}
      
      /* =========================
   MENÚ HAMBURGUESA
========================= */

const hamburger =
  document.querySelector(".hamburger");

const navLinks =
  document.querySelector(".nav-links");

if (hamburger && navLinks) {

  hamburger.addEventListener(
    "click",
    () => {

      navLinks.classList.toggle(
        "active"
      );

    }
  );

}

/* =========================
   NAVBAR ACTIVA
========================= */

const currentPage =
  window.location.pathname
    .split("/")
    .pop();

const links =
  document.querySelectorAll(
    ".nav-links a"
  );

links.forEach(link => {

  const href =
    link.getAttribute("href");

  if (href === currentPage) {

    link.classList.add(
      "active"
    );

  }

});

      /* =========================
         SELECTOR IDIOMA
      ========================= */

      const langToggle =
        document.querySelector(".lang-toggle");

      const langMenu =
        document.querySelector(".lang-menu");

      if (langToggle && langMenu) {

        langToggle.addEventListener("click", (event) => {

          event.stopPropagation();

          langMenu.classList.toggle("active");

        });

      }

      /* =========================
         CERRAR MENÚ IDIOMA
      ========================= */

      document.addEventListener("click", (event) => {

        const isClickInside =
          event.target.closest(".lang-selector");

        if (!isClickInside && langMenu) {

          langMenu.classList.remove("active");

        }

      });

    })

    .catch(error => console.error(error));

  /* =========================
     FOOTER
  ========================= */

  fetch("components/footer.html")

    .then(response => response.text())

    .then(data => {

      document.getElementById(
        "footer-placeholder"
      ).innerHTML = data;

    })

    .catch(error => console.error(error));

});

/* =========================
   BOTÓN SCROLL TOP
========================= */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    const scrollBtn =
      document.getElementById(
        "scrollTopBtn"
      );

    if (!scrollBtn) return;

    window.addEventListener(
      "scroll",
      () => {

        if (
          window.scrollY > 300
        ) {

          scrollBtn.classList.add(
            "show"
          );

        }

        else {

          scrollBtn.classList.remove(
            "show"
          );

        }

      }
    );

    scrollBtn.addEventListener(
      "click",
      () => {

        window.scrollTo({

          top: 0,

          behavior: "smooth"

        });

      }
    );


    /* =========================
   SCROLL REVEAL
========================= */

const reveals =

  document.querySelectorAll(
    ".reveal"
  );

function revealOnScroll() {

  reveals.forEach(item => {

    const windowHeight =
      window.innerHeight;

    const revealTop =

      item.getBoundingClientRect()
        .top;

    const revealPoint = 100;

    if (

      revealTop <
      windowHeight -
      revealPoint

    ) {

      item.classList.add(
        "active"
      );

    }

  });

}

window.addEventListener(
  "scroll",
  revealOnScroll
);

revealOnScroll();

  }
);

/* =========================
   LOADER PREMIUM
========================= */

window.addEventListener(
  "load",
  () => {

    const loader =

      document.getElementById(
        "loader"
      );

    if (loader) {

      setTimeout(() => {

        loader.classList.add(
          "hidden"
        );

      },2000);

    }

  }
);

