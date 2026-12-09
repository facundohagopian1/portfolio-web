// Página de un proyecto: tira horizontal de fotos que se agrandan al pasar el mouse.
(() => {
  const CATEGORIAS = {
    moda: { es: "Moda", en: "Fashion" },
    teatro: { es: "Escena", en: "Stage" },
    eventos: { es: "Eventos", en: "Events" },
    editorial: { es: "Editorial", en: "Editorial" },
    producto: { es: "Producto", en: "Product" },
  };
  const en = () => window.idioma && window.idioma() === "en";
  const nombre = p => (en() && typeof PROYECTOS_EN !== "undefined" && PROYECTOS_EN[p]) || p || "";

  // Lista de proyectos en el orden de contenido.js
  const proyectos = [];
  FOTOS.forEach(f => {
    const ultimo = proyectos[proyectos.length - 1];
    if (ultimo && ultimo.nombre === f.proyecto) ultimo.fotos.push(f);
    else proyectos.push({ nombre: f.proyecto, categoria: f.categoria, slug: slugProyecto(f.proyecto), fotos: [f] });
  });

  const slug = new URLSearchParams(location.search).get("p");
  const indice = Math.max(0, proyectos.findIndex(p => p.slug === slug));
  const proyecto = proyectos[indice];
  if (!proyecto) { location.href = "index.html"; return; }

  // Número dentro de su categoría: (01), (02)...
  const deLaCategoria = proyectos.filter(p => p.categoria === proyecto.categoria);
  const numero = String(deLaCategoria.indexOf(proyecto) + 1).padStart(2, "0");
  const siguiente = proyectos[(indice + 1) % proyectos.length];
  const anterior = proyectos[(indice - 1 + proyectos.length) % proyectos.length];

  function textos() {
    const cat = CATEGORIAS[proyecto.categoria] || { es: proyecto.categoria, en: proyecto.categoria };
    const lang = en() ? "en" : "es";
    document.title = nombre(proyecto.nombre) + " | Facundo Hagopian";
    document.querySelector(".pp-numero").textContent = `(${numero})`;
    document.querySelector(".pp-titulo").textContent = nombre(proyecto.nombre);
    document.querySelector(".pp-meta").textContent =
      `${cat[lang]} · ${proyecto.fotos.length} ${lang === "en" ? "photos" : "fotos"}` +
      (typeof VIDEOS_PROYECTO !== "undefined" && VIDEOS_PROYECTO[proyecto.nombre] ? " · reel" : "");
    const sig = document.getElementById("siguiente");
    sig.href = "proyecto.html?p=" + siguiente.slug;
    sig.textContent = (lang === "en" ? "Next: " : "Siguiente: ") + nombre(siguiente.nombre) + " →";
    const ant = document.getElementById("anterior");
    ant.href = "proyecto.html?p=" + anterior.slug;
    ant.textContent = "← " + (lang === "en" ? "Previous" : "Anterior");
  }
  textos();
  document.addEventListener("idioma", textos);

  // "Volver" lleva a la categoría del proyecto en la portada
  const volverA = "index.html#" + ({ teatro: "escena" }[proyecto.categoria] || proyecto.categoria);
  document.querySelectorAll(".pp-volver").forEach(a => a.href = volverA);

  // Tira de fotos (y el video del proyecto, si tiene, primero)
  const tira = document.getElementById("tira");
  const video = typeof VIDEOS_PROYECTO !== "undefined" && VIDEOS_PROYECTO[proyecto.nombre];
  if (video) {
    const fig = document.createElement("figure");
    fig.className = "pp-foto pp-video";
    fig.style.setProperty("--i", 0);
    fig.innerHTML = `<video src="videos/${video.archivo}" ${video.poster ? `poster="videos/${video.poster}"` : ""} controls playsinline preload="metadata"></video>`;
    tira.appendChild(fig);
  }
  const desfase = video ? 1 : 0;
  proyecto.fotos.forEach((f, i) => {
    const fig = document.createElement("figure");
    fig.className = "pp-foto";
    fig.style.setProperty("--i", i + desfase);
    const img = document.createElement("img");
    img.src = "fotos/" + f.archivo;
    img.alt = nombre(proyecto.nombre);
    img.loading = i < 6 ? "eager" : "lazy";
    img.decoding = "async";
    img.draggable = false;
    fig.appendChild(img);
    fig.addEventListener("click", () => abrirVisor(i));
    tira.appendChild(fig);
  });

  // La rueda del mouse (vertical) mueve la tira de costado
  tira.addEventListener("wheel", e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      tira.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  // Arrastrar con el mouse para mover la tira
  let arrastrando = false, inicioX = 0, inicioScroll = 0, movido = 0;
  tira.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    arrastrando = true; movido = 0; inicioX = e.clientX; inicioScroll = tira.scrollLeft;
  });
  window.addEventListener("pointermove", e => {
    if (!arrastrando) return;
    movido = Math.abs(e.clientX - inicioX);
    tira.scrollLeft = inicioScroll - (e.clientX - inicioX);
    tira.classList.toggle("arrastrando", movido > 5);
  });
  window.addEventListener("pointerup", () => { arrastrando = false; setTimeout(() => tira.classList.remove("arrastrando"), 0); });
  tira.addEventListener("click", e => { if (movido > 5) { e.stopPropagation(); e.preventDefault(); } }, true);

  // Visor a pantalla completa
  const visor = document.getElementById("visor");
  const visorImg = visor.querySelector(".visor__imagen");
  const visorPie = visor.querySelector(".visor__pie");
  let actual = 0;
  function mostrar() {
    visorImg.src = "fotos/" + proyecto.fotos[actual].archivo;
    visorPie.textContent = `${nombre(proyecto.nombre)} · ${actual + 1}/${proyecto.fotos.length}`;
  }
  function abrirVisor(i) { actual = i; mostrar(); visor.hidden = false; document.body.style.overflow = "hidden"; }
  function cerrarVisor() { visor.hidden = true; document.body.style.overflow = ""; }
  function mover(p) { actual = (actual + p + proyecto.fotos.length) % proyecto.fotos.length; mostrar(); }
  visor.querySelector(".visor__cerrar").addEventListener("click", cerrarVisor);
  visor.querySelector(".visor__anterior").addEventListener("click", () => mover(-1));
  visor.querySelector(".visor__siguiente").addEventListener("click", () => mover(1));
  visor.addEventListener("click", e => { if (e.target === visor) cerrarVisor(); });
  document.addEventListener("keydown", e => {
    if (!visor.hidden) {
      if (e.key === "Escape") cerrarVisor();
      if (e.key === "ArrowLeft") mover(-1);
      if (e.key === "ArrowRight") mover(1);
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      tira.scrollBy({ left: e.key === "ArrowRight" ? 320 : -320, behavior: "smooth" });
    }
  });
})();
