// Idioma del sitio: español o inglés.
// Se carga en el <head> para que la página aparezca directo en el idioma correcto.
// Los textos traducidos van en el HTML como pares: <span data-lang="es">…</span><span data-lang="en">…</span>
(function () {
  var guardado = null;
  try { guardado = localStorage.getItem("idioma"); } catch (e) {}
  var navegador = (navigator.language || "es").toLowerCase().indexOf("es") === 0 ? "es" : "en";
  document.documentElement.lang = guardado || navegador;

  window.cambiarIdioma = function (lang) {
    document.documentElement.lang = lang;
    try { localStorage.setItem("idioma", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("idioma", { detail: lang }));
  };
  window.idioma = function () { return document.documentElement.lang === "en" ? "en" : "es"; };

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-set-lang]");
    if (b) { e.preventDefault(); window.cambiarIdioma(b.getAttribute("data-set-lang")); }
  });
})();
