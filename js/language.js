async function loadLanguage(
  lang
) {

  try {

    const response =
      await fetch(
        `languages/${lang}.json`
      );

    const translations =
      await response.json();

    document
      .querySelectorAll(
        "[data-translate]"
      )
      .forEach(element => {

        const key =
          element.dataset.translate;

       if (
  translations[key]
) {

  /* PLACEHOLDER */

  if (

    element.hasAttribute(
      "data-translate-placeholder"
    )

  ) {

    const placeholderKey =

      element.dataset
        .translatePlaceholder;

    element.placeholder =

      translations[
        placeholderKey
      ];

  }

  /* TEXTO NORMAL */

  else {

    element.textContent =

      translations[key];

  }

}

      });

  }

  catch(error) {

    console.error(
      "Error idioma:",
      error
    );

  }

}

function initializeLanguage() {

  const languageButtons =
    document.querySelectorAll(
      ".language"
    );

  languageButtons.forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const selectedLang =
          button.dataset.lang;

        loadLanguage(
          selectedLang
        );

        localStorage.setItem(
          "language",
          selectedLang
        );

      }
    );

  });

  const savedLanguage =
    localStorage.getItem(
      "language"
    ) || "es";

  loadLanguage(
    savedLanguage
  );

}