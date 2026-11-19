/*
 * Variabler för knapp och rot som kopplas / letas upp i dokumentet och binds mot variabeln.
 */
const btnThemeToggle = document.querySelector(".theme-toggle");
const docRoot = document.documentElement;

/*
 * Knappen är dold om inte javascript laddas.
 */
btnThemeToggle.hidden = false;

/*
 * Funkton som lyssnar efter ett klick på knappen och utför ändringen av temat / color scheme.
 */
btnThemeToggle.addEventListener("click", () => {
  const darkTheme = getComputedStyle(docRoot).colorScheme === "dark";
  const newTheme = darkTheme ? "light" : "dark";

  /*
   * Sätter dokumentets root tema till det nyvalda temat.
   */
  docRoot.dataset.theme = newTheme;
  localStorage.setItem("currentTheme", newTheme);
});
