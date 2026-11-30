(() => {
  const galeria = document.getElementById("galeria");
  const vacio = document.getElementById("galeria-vacia");
  const filtros = document.querySelectorAll(".filtro");
  const visor = document.getElementById("visor");
  const visorImg = visor.querySelector(".visor__imagen");
  const visorPie = visor.querySelector(".visor__pie");
  let visibles = [];
  let actual = 0;

  // Miniatura liviana (900 px) para la grilla; el visor usa la foto completa
  const mini = archivo => "fotos/miniaturas/" + archivo;
  const en = () => window.idioma && window.idioma() === "en";
  const nombre = p => (en() && typeof PROYECTOS_EN !== "undefined" && PROYECTOS_EN[p]) || p || "";
  let categoriaActual = "todo";

  // Agrupa las fotos por proyecto, respetando el orden de contenido.js
  function agrupar(fotos) {
    const grupos = [];
    fotos.forEach(f => {
      const ultimo = grupos[grupos.length - 1];
      if (ultimo && ultimo.nombre === f.proyecto) ultimo.fotos.push(f);
      else grupos.push({ nombre: f.proyecto || "", fotos: [f] });
    });
    return grupos;
  }

  function pintarGaleria(categoria) {
    categoriaActual = categoria;
    const fotos = categoria === "todo" ? FOTOS : FOTOS.filter(f => f.categoria === categoria);
    galeria.innerHTML = "";
    agrupar(fotos).forEach(grupo => {
      const bloque = document.createElement("section");
      bloque.className = "proyecto";

      // Fila clickeable: título, cantidad y tira de miniaturas. Lleva a la página del proyecto.
      const cab = document.createElement("a");
      cab.className = "proyecto__cabecera";
      cab.href = "proyecto.html?p=" + slugProyecto(grupo.nombre);
      cab.innerHTML = `
        <span class="proyecto__fila">
          <span class="proyecto__titulo"></span>
          <span class="proyecto__meta">${grupo.fotos.length} ${en() ? "photos" : "fotos"} <span class="proyecto__flecha" aria-hidden="true">→</span></span>
        </span>
        <span class="proyecto__tira"></span>`;
      cab.querySelector(".proyecto__titulo").textContent = nombre(grupo.nombre);
      const tira = cab.querySelector(".proyecto__tira");
      grupo.fotos.slice(0, 6).forEach(f => {
        const im = document.createElement("img");
        im.src = mini(f.archivo); im.alt = ""; im.loading = "lazy"; im.decoding = "async";
        tira.appendChild(im);
      });
      bloque.appendChild(cab);
      galeria.appendChild(bloque);
    });
    vacio.hidden = fotos.length > 0;
  }

  filtros.forEach(btn => btn.addEventListener("click", () => {
    filtros.forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");
    pintarGaleria(btn.dataset.categoria);
  }));

  function abrirVisor(fotos, i) {
    visibles = fotos;
    actual = i;
    mostrar();
    visor.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function cerrarVisor() {
    visor.hidden = true;
    document.body.style.overflow = "";
  }
  function mostrar() {
    const foto = visibles[actual];
    visorImg.src = "fotos/" + foto.archivo;
    visorImg.alt = foto.titulo || "";
    visorPie.textContent = foto.titulo || nombre(foto.proyecto);
  }
  function mover(paso) {
    actual = (actual + paso + visibles.length) % visibles.length;
    mostrar();
  }

  visor.querySelector(".visor__cerrar").addEventListener("click", cerrarVisor);
  visor.querySelector(".visor__anterior").addEventListener("click", () => mover(-1));
  visor.querySelector(".visor__siguiente").addEventListener("click", () => mover(1));
  visor.addEventListener("click", e => { if (e.target === visor) cerrarVisor(); });
  document.addEventListener("keydown", e => {
    if (visor.hidden) return;
    if (e.key === "Escape") cerrarVisor();
    if (e.key === "ArrowLeft") mover(-1);
    if (e.key === "ArrowRight") mover(1);
  });

  function pintarVideos() {
    const lista = document.getElementById("lista-videos");
    if (!VIDEOS.length) {
      document.getElementById("videos").hidden = true;
      return;
    }
    lista.innerHTML = "";
    const lang = en() ? "en" : "es";
    VIDEOS.forEach(v => {
      const caja = document.createElement("article");
      caja.className = "video";
      const marco = document.createElement("div");
      marco.className = "video__marco";
      if (v.tipo === "archivo") {
        marco.innerHTML = `<video src="videos/${v.archivo}" ${v.poster ? `poster="videos/${v.poster}"` : ""} controls playsinline preload="none"></video>`;
      } else {
        const src = v.tipo === "vimeo"
          ? `https://player.vimeo.com/video/${v.id}?title=0&byline=0&portrait=0&dnt=1&color=ffffff`
          : `https://www.youtube-nocookie.com/embed/${v.id}?rel=0`;
        marco.innerHTML = `<iframe src="${src}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
        marco.querySelector("iframe").title = v.titulo || "Video";
      }
      caja.appendChild(marco);
      const pie = document.createElement("div");
      pie.className = "video__pie";
      const linea = (clase, texto) => { if (!texto) return; const p = document.createElement("p"); p.className = clase; p.textContent = texto; pie.appendChild(p); };
      linea("video__titulo", [v.titulo, v.anio].filter(Boolean).join(" · "));
      const dir = v.direccion ? (lang === "en" ? "Dir. " : "Dir. ") + v.direccion : "";
      linea("video__datos", [v.rol && v.rol[lang], dir].filter(Boolean).join(" · "));
      linea("video__nota", v.nota && v.nota[lang]);
      caja.appendChild(pie);
      lista.appendChild(caja);
    });
  }

  // Portada sola: las secciones de abajo aparecen recién al elegir una opción
  const ALIAS = { escena: "teatro" };
  const SECCIONES = ["trabajo", "videos", "contacto"];
  function mostrar(id) {
    SECCIONES.forEach(s => document.getElementById(s).hidden = s !== id);
    document.getElementById("pie").hidden = !id;
    let alguna = false;
    document.querySelectorAll(".portada__categorias a").forEach(a => {
      const activa = !!id && a.getAttribute("href").slice(1) === location.hash.slice(1);
      a.classList.toggle("activa", activa);
      alguna = alguna || activa;
    });
    document.querySelector(".portada__categorias").classList.toggle("hay-activa", alguna);
  }
  function filtrarPorHash() {
    const h = location.hash.slice(1);
    if (!h || h === "inicio") { mostrar(null); return; }
    if (h === "videos" || h === "contacto") {
      mostrar(h);
    } else {
      const cat = h === "trabajo" ? "todo" : (ALIAS[h] || h);
      const btn = document.querySelector(`.filtro[data-categoria="${cat}"]`);
      if (!btn) { mostrar(null); return; }
      mostrar("trabajo");
      btn.click();
    }
    requestAnimationFrame(() => document.getElementById(h === "videos" || h === "contacto" ? h : "trabajo").scrollIntoView({ behavior: "smooth" }));
  }
  window.addEventListener("hashchange", filtrarPorHash);
  // Al cambiar de idioma se vuelve a dibujar la galería con los títulos traducidos
  document.addEventListener("idioma", () => { pintarGaleria(categoriaActual); pintarVideos(); });

  document.getElementById("anio").textContent = new Date().getFullYear();
  pintarGaleria("todo");
  pintarVideos();
  filtrarPorHash();
})();
