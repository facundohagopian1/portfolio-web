# Portfolio web — Facundo Hagopian

Sitio estático (HTML, CSS y JS, sin dependencias) listo para subir a GitHub y publicar con Cloudflare Pages.

## Estructura

```
portfolio-web/
├── referencias/     Inspiración y material de consulta. NO se sube a GitHub ni se publica.
│   ├── moda/ teatro/ eventos/ editorial/ producto/
│   └── web-y-diseno/    Capturas de webs que te gusten, tipografías, paletas
├── fotos/           Fotos exportadas para la web (se publican)
│   ├── portada/         portada.jpg = imagen grande de inicio
│   └── moda/ teatro/ eventos/ editorial/ producto/
├── videos/          Clips cortos MP4 y sus posters (se publican)
├── assets/
│   ├── css/estilos.css
│   └── js/contenido.js   ← acá cargás fotos y videos
│       js/sitio.js       (lógica de galería, filtros y visor)
├── index.html
├── _headers         Caché para Cloudflare
└── .gitignore       Excluye referencias/ y archivos pesados
```

## Cómo exportar las fotos

- **Tamaño:** 2000 px del lado largo (portada: 2400 a 2800 px).
- **Peso:** apuntá a 300 a 500 KB por foto. Portada hasta ~800 KB.
- **Formato:** JPG calidad 70 a 80 en Lightroom/Photoshop, perfil **sRGB** (si no, los colores se lavan en el navegador).
- **Nombres:** minúsculas, sin espacios ni tildes. Ej: `lorane-atelier-01.jpg`, `sala-verdi-03.jpg`.
- Quitá metadatos de cámara/GPS si no querés publicarlos (en Lightroom: Metadatos → Solo copyright).

## Video de fondo de la portada

- `videos/fondo.mp4` (1920 px, ~6,5 MB) para escritorio y `videos/fondo-movil.mp4` (1280 px, ~3 MB) para celular. Sin audio, en loop.
- `fotos/portada/portada.jpg` es el primer fotograma: se ve mientras carga el video y es la imagen que aparece al compartir el link.
- Para cambiarlo, reemplazá esos tres archivos con los mismos nombres.

## Videos

Cloudflare Pages acepta archivos de hasta **25 MB**. Por eso:
- **Reels y piezas largas:** subilas a Vimeo o YouTube y cargá el ID en `contenido.js`.
- **Loops cortos (10 a 20 s):** MP4 H.264, 1080p o 720p, sin audio si es ambiente, idealmente menos de 8 MB. Van en `videos/`.

## Cómo sumar contenido

Cada foto necesita dos versiones con el mismo nombre: la completa en `fotos/<categoria>/` y una miniatura de 900 px en `fotos/miniaturas/<categoria>/`. La galería muestra las miniaturas y el visor la foto completa. Si me pasás fotos nuevas, las miniaturas las genero yo.

1. Exportá la foto y dejala en la carpeta de su categoría dentro de `fotos/`.
2. Abrí `assets/js/contenido.js` y agregá una línea:
   `{ archivo: "moda/lorane-atelier-01.jpg", categoria: "moda", titulo: "Lorane Atelier" },`
3. El orden de la lista es el orden en la web. Poné las más fuertes arriba.

Para verla en tu compu: abrí `index.html` con doble clic en el navegador.

## Publicar en Cloudflare Pages

1. Creá un repositorio en GitHub (ej. `portfolio-web`) y subí esta carpeta.
2. En Cloudflare: Workers & Pages → Create → Pages → Connect to Git → elegí el repo.
3. Configuración de build: **Framework preset: None**, **Build command: vacío**, **Build output directory: `/`**.
4. Deploy. Cada vez que subas cambios a GitHub, la web se actualiza sola.
5. Dominio propio: en el proyecto de Pages → Custom domains.

## Pendiente de completar en `index.html`

- Texto de "Sobre mí".
- Mail e Instagram reales en "Contacto".

## Publicación (desde 2026-11-30)
- Web: https://facundohagopian.com (Cloudflare Pages, proyecto "facundohagopian").
- Código: github.com/facundohagopian1/portfolio-web. Cada cambio en la rama main se publica solo en ~3 minutos.
- Visitas: Cloudflare → Workers & Pages → facundohagopian → Metrics → Web Analytics.
