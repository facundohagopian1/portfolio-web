// ============================================================
// CONTENIDO DEL PORTFOLIO
// Acá es lo único que tenés que tocar para sumar fotos o videos.
// ============================================================

// FOTOS: una línea por foto. "archivo" es la ruta dentro de /fotos.
// "proyecto" agrupa las fotos bajo un título en la galería.
// El orden de la lista es el orden en que aparecen en la web.
const FOTOS = [
  // ---- Moda ----

  // Rosarito Badel x Stdiotres
  { archivo: "moda/rosarito-badel-x-stdiotres-01.jpg", categoria: "moda", proyecto: "Rosarito Badel x Stdiotres" },
  { archivo: "moda/rosarito-badel-x-stdiotres-02.jpg", categoria: "moda", proyecto: "Rosarito Badel x Stdiotres" },
  { archivo: "moda/rosarito-badel-x-stdiotres-03.jpg", categoria: "moda", proyecto: "Rosarito Badel x Stdiotres" },
  { archivo: "moda/rosarito-badel-x-stdiotres-04.jpg", categoria: "moda", proyecto: "Rosarito Badel x Stdiotres" },
  { archivo: "moda/rosarito-badel-x-stdiotres-05.jpg", categoria: "moda", proyecto: "Rosarito Badel x Stdiotres" },
  { archivo: "moda/rosarito-badel-x-stdiotres-06.jpg", categoria: "moda", proyecto: "Rosarito Badel x Stdiotres" },
  { archivo: "moda/rosarito-badel-x-stdiotres-07.jpg", categoria: "moda", proyecto: "Rosarito Badel x Stdiotres" },
  { archivo: "moda/rosarito-badel-x-stdiotres-08.jpg", categoria: "moda", proyecto: "Rosarito Badel x Stdiotres" },

  // Eterno 96 (fotos fijas del cortometraje)
  { archivo: "moda/eterno-96-01.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-02.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-03.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-04.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-05.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-06.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-07.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-08.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-09.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-10.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-11.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-12.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-13.jpg", categoria: "moda", proyecto: "Eterno 96" },
  { archivo: "moda/eterno-96-14.jpg", categoria: "moda", proyecto: "Eterno 96" },

  // ---- Moda, importadas de myportfolio ----

  // Clarizzza
  { archivo: "moda/clarizzza-01.jpg", categoria: "moda", proyecto: "Clarizzza" },
  { archivo: "moda/clarizzza-02.jpg", categoria: "moda", proyecto: "Clarizzza" },
  { archivo: "moda/clarizzza-03.jpg", categoria: "moda", proyecto: "Clarizzza" },
  { archivo: "moda/clarizzza-04.jpg", categoria: "moda", proyecto: "Clarizzza" },
  { archivo: "moda/clarizzza-05.jpg", categoria: "moda", proyecto: "Clarizzza" },
  { archivo: "moda/clarizzza-06.jpg", categoria: "moda", proyecto: "Clarizzza" },
  { archivo: "moda/clarizzza-07.jpg", categoria: "moda", proyecto: "Clarizzza" },

  // De Flores y Floreros
  { archivo: "moda/de-flores-y-floreros-01.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-02.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-03.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-04.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-05.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-06.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-07.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-08.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-09.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-10.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-11.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-12.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },
  { archivo: "moda/de-flores-y-floreros-13.jpg", categoria: "moda", proyecto: "De Flores y Floreros" },

  // Desfile Egreso ORT 2026
  { archivo: "moda/desfile-egreso-ort-2026-01.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-02.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-03.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-04.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-05.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-06.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-07.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-08.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-09.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-10.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-11.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-12.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-13.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-14.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-15.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-16.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-17.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },
  { archivo: "moda/desfile-egreso-ort-2026-18.jpg", categoria: "moda", proyecto: "Desfile Egreso ORT 2026" },

  // Ser a través de otro, ORT
  { archivo: "moda/ser-a-traves-de-otro-ort-01.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-02.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-03.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-04.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-05.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-06.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-07.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-08.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-09.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-10.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-11.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-12.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-13.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },
  { archivo: "moda/ser-a-traves-de-otro-ort-14.jpg", categoria: "moda", proyecto: "Ser a través de otro, ORT" },

  // ENTRE, Diseño de Modas ORT
  { archivo: "moda/entre-diseno-de-modas-ort-01.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },
  { archivo: "moda/entre-diseno-de-modas-ort-02.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },
  { archivo: "moda/entre-diseno-de-modas-ort-03.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },
  { archivo: "moda/entre-diseno-de-modas-ort-04.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },
  { archivo: "moda/entre-diseno-de-modas-ort-05.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },
  { archivo: "moda/entre-diseno-de-modas-ort-06.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },
  { archivo: "moda/entre-diseno-de-modas-ort-07.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },
  { archivo: "moda/entre-diseno-de-modas-ort-08.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },
  { archivo: "moda/entre-diseno-de-modas-ort-09.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },
  { archivo: "moda/entre-diseno-de-modas-ort-10.jpg", categoria: "moda", proyecto: "ENTRE, Diseño de Modas ORT" },

  // Test Shoot, Natalia Fuentes
  { archivo: "moda/test-shoot-natalia-fuentes-01.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-02.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-03.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-04.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-05.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-06.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-07.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-08.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-09.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-10.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },
  { archivo: "moda/test-shoot-natalia-fuentes-11.jpg", categoria: "moda", proyecto: "Test Shoot, Natalia Fuentes" },

  // Nada de esto fue premeditado
  { archivo: "moda/nada-de-esto-fue-premeditado-01.jpg", categoria: "moda", proyecto: "Nada de esto fue premeditado" },
  { archivo: "moda/nada-de-esto-fue-premeditado-02.jpg", categoria: "moda", proyecto: "Nada de esto fue premeditado" },
  { archivo: "moda/nada-de-esto-fue-premeditado-03.jpg", categoria: "moda", proyecto: "Nada de esto fue premeditado" },
  { archivo: "moda/nada-de-esto-fue-premeditado-04.jpg", categoria: "moda", proyecto: "Nada de esto fue premeditado" },
  { archivo: "moda/nada-de-esto-fue-premeditado-05.jpg", categoria: "moda", proyecto: "Nada de esto fue premeditado" },
  { archivo: "moda/nada-de-esto-fue-premeditado-06.jpg", categoria: "moda", proyecto: "Nada de esto fue premeditado" },
  { archivo: "moda/nada-de-esto-fue-premeditado-07.jpg", categoria: "moda", proyecto: "Nada de esto fue premeditado" },

  // Macarena Cancela, previa MoWeek
  { archivo: "moda/macarena-cancela-previa-moweek-01.jpg", categoria: "moda", proyecto: "Macarena Cancela, previa MoWeek" },
  { archivo: "moda/macarena-cancela-previa-moweek-02.jpg", categoria: "moda", proyecto: "Macarena Cancela, previa MoWeek" },
  { archivo: "moda/macarena-cancela-previa-moweek-03.jpg", categoria: "moda", proyecto: "Macarena Cancela, previa MoWeek" },
  { archivo: "moda/macarena-cancela-previa-moweek-04.jpg", categoria: "moda", proyecto: "Macarena Cancela, previa MoWeek" },
  { archivo: "moda/macarena-cancela-previa-moweek-05.jpg", categoria: "moda", proyecto: "Macarena Cancela, previa MoWeek" },
  { archivo: "moda/macarena-cancela-previa-moweek-06.jpg", categoria: "moda", proyecto: "Macarena Cancela, previa MoWeek" },
  { archivo: "moda/macarena-cancela-previa-moweek-07.jpg", categoria: "moda", proyecto: "Macarena Cancela, previa MoWeek" },
  { archivo: "moda/macarena-cancela-previa-moweek-08.jpg", categoria: "moda", proyecto: "Macarena Cancela, previa MoWeek" },
  { archivo: "moda/macarena-cancela-previa-moweek-09.jpg", categoria: "moda", proyecto: "Macarena Cancela, previa MoWeek" },

  // Rotunda x Malena Gómez
  { archivo: "moda/rotunda-x-malena-gomez-01.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-02.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-03.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-04.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-05.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-06.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-07.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-08.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-09.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-10.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },
  { archivo: "moda/rotunda-x-malena-gomez-11.jpg", categoria: "moda", proyecto: "Rotunda x Malena Gómez" },

  // Eterna Fiesta, Mirada Couture x Felipe Poggio
  { archivo: "moda/eterna-fiesta-mirada-couture-01.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-02.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-03.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-04.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-05.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-06.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-07.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-08.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-09.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-10.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-11.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },
  { archivo: "moda/eterna-fiesta-mirada-couture-12.jpg", categoria: "moda", proyecto: "Eterna Fiesta, Mirada Couture x Felipe Poggio" },

  // A. del Amour, archivo
  { archivo: "moda/a-del-amour-archivo-01.jpg", categoria: "moda", proyecto: "A. del Amour, archivo" },
  { archivo: "moda/a-del-amour-archivo-02.jpg", categoria: "moda", proyecto: "A. del Amour, archivo" },
  { archivo: "moda/a-del-amour-archivo-03.jpg", categoria: "moda", proyecto: "A. del Amour, archivo" },
  { archivo: "moda/a-del-amour-archivo-04.jpg", categoria: "moda", proyecto: "A. del Amour, archivo" },
  { archivo: "moda/a-del-amour-archivo-05.jpg", categoria: "moda", proyecto: "A. del Amour, archivo" },
  { archivo: "moda/a-del-amour-archivo-06.jpg", categoria: "moda", proyecto: "A. del Amour, archivo" },
  { archivo: "moda/a-del-amour-archivo-07.jpg", categoria: "moda", proyecto: "A. del Amour, archivo" },
  { archivo: "moda/a-del-amour-archivo-08.jpg", categoria: "moda", proyecto: "A. del Amour, archivo" },
  { archivo: "moda/a-del-amour-archivo-09.jpg", categoria: "moda", proyecto: "A. del Amour, archivo" },

  // VDamiani Summer Archive
  { archivo: "moda/vdamiani-summer-archive-01.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-02.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-03.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-04.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-05.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-06.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-07.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-08.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-09.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-10.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-11.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-12.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },
  { archivo: "moda/vdamiani-summer-archive-13.jpg", categoria: "moda", proyecto: "VDamiani Summer Archive" },

  // Círculo X
  { archivo: "moda/circulo-x-01.jpg", categoria: "moda", proyecto: "Círculo X" },
  { archivo: "moda/circulo-x-02.jpg", categoria: "moda", proyecto: "Círculo X" },
  { archivo: "moda/circulo-x-03.jpg", categoria: "moda", proyecto: "Círculo X" },
  { archivo: "moda/circulo-x-04.jpg", categoria: "moda", proyecto: "Círculo X" },
  { archivo: "moda/circulo-x-05.jpg", categoria: "moda", proyecto: "Círculo X" },
  { archivo: "moda/circulo-x-06.jpg", categoria: "moda", proyecto: "Círculo X" },
  { archivo: "moda/circulo-x-07.jpg", categoria: "moda", proyecto: "Círculo X" },
  { archivo: "moda/circulo-x-08.jpg", categoria: "moda", proyecto: "Círculo X" },
  { archivo: "moda/circulo-x-09.jpg", categoria: "moda", proyecto: "Círculo X" },

  // Espiral, cápsula diciembre 2025
  { archivo: "moda/espiral-capsula-diciembre-2025-01.jpg", categoria: "moda", proyecto: "Espiral, cápsula diciembre 2025" },
  { archivo: "moda/espiral-capsula-diciembre-2025-02.jpg", categoria: "moda", proyecto: "Espiral, cápsula diciembre 2025" },
  { archivo: "moda/espiral-capsula-diciembre-2025-03.jpg", categoria: "moda", proyecto: "Espiral, cápsula diciembre 2025" },
  { archivo: "moda/espiral-capsula-diciembre-2025-04.jpg", categoria: "moda", proyecto: "Espiral, cápsula diciembre 2025" },
  { archivo: "moda/espiral-capsula-diciembre-2025-05.jpg", categoria: "moda", proyecto: "Espiral, cápsula diciembre 2025" },
  { archivo: "moda/espiral-capsula-diciembre-2025-06.jpg", categoria: "moda", proyecto: "Espiral, cápsula diciembre 2025" },
  { archivo: "moda/espiral-capsula-diciembre-2025-07.jpg", categoria: "moda", proyecto: "Espiral, cápsula diciembre 2025" },
  { archivo: "moda/espiral-capsula-diciembre-2025-08.jpg", categoria: "moda", proyecto: "Espiral, cápsula diciembre 2025" },

  // Valentina González, video poema
  { archivo: "moda/valentina-gonzalez-video-poema-01.jpg", categoria: "moda", proyecto: "Valentina González, video poema" },
  { archivo: "moda/valentina-gonzalez-video-poema-02.jpg", categoria: "moda", proyecto: "Valentina González, video poema" },
  { archivo: "moda/valentina-gonzalez-video-poema-03.jpg", categoria: "moda", proyecto: "Valentina González, video poema" },
  { archivo: "moda/valentina-gonzalez-video-poema-04.jpg", categoria: "moda", proyecto: "Valentina González, video poema" },

  // Espiral, cápsula setiembre 2025, Maite
  { archivo: "moda/espiral-capsula-setiembre-2025-maite-01.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Maite" },
  { archivo: "moda/espiral-capsula-setiembre-2025-maite-02.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Maite" },
  { archivo: "moda/espiral-capsula-setiembre-2025-maite-03.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Maite" },
  { archivo: "moda/espiral-capsula-setiembre-2025-maite-04.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Maite" },
  { archivo: "moda/espiral-capsula-setiembre-2025-maite-05.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Maite" },
  { archivo: "moda/espiral-capsula-setiembre-2025-maite-06.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Maite" },
  { archivo: "moda/espiral-capsula-setiembre-2025-maite-07.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Maite" },
  { archivo: "moda/espiral-capsula-setiembre-2025-maite-08.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Maite" },

  // Espiral, cápsula setiembre 2025, Matías
  { archivo: "moda/espiral-capsula-setiembre-2025-matias-01.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Matías" },
  { archivo: "moda/espiral-capsula-setiembre-2025-matias-02.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Matías" },
  { archivo: "moda/espiral-capsula-setiembre-2025-matias-03.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Matías" },
  { archivo: "moda/espiral-capsula-setiembre-2025-matias-04.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Matías" },
  { archivo: "moda/espiral-capsula-setiembre-2025-matias-05.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Matías" },
  { archivo: "moda/espiral-capsula-setiembre-2025-matias-06.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Matías" },
  { archivo: "moda/espiral-capsula-setiembre-2025-matias-07.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Matías" },
  { archivo: "moda/espiral-capsula-setiembre-2025-matias-08.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Matías" },
  { archivo: "moda/espiral-capsula-setiembre-2025-matias-09.jpg", categoria: "moda", proyecto: "Espiral, cápsula setiembre 2025, Matías" },

  // Producción final, Fotografía de Moda, Casa Arbus
  { archivo: "moda/casa-arbus-produccion-final-01.jpg", categoria: "moda", proyecto: "Producción final, Fotografía de Moda, Casa Arbus" },
  { archivo: "moda/casa-arbus-produccion-final-02.jpg", categoria: "moda", proyecto: "Producción final, Fotografía de Moda, Casa Arbus" },
  { archivo: "moda/casa-arbus-produccion-final-03.jpg", categoria: "moda", proyecto: "Producción final, Fotografía de Moda, Casa Arbus" },
  { archivo: "moda/casa-arbus-produccion-final-04.jpg", categoria: "moda", proyecto: "Producción final, Fotografía de Moda, Casa Arbus" },

  // ---- Escena (carpeta fotos/teatro) y Eventos, importadas de myportfolio ----
  // Juan Wauters en Sala Verdi
  { archivo: "teatro/juan-wauters-en-sala-verdi-01.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-02.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-03.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-04.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-05.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-06.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-07.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-08.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-09.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-10.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-11.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-12.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },
  { archivo: "teatro/juan-wauters-en-sala-verdi-13.jpg", categoria: "teatro", proyecto: "Juan Wauters en Sala Verdi" },

  // Les Bons Vivants, Locanda (con reel: ver VIDEOS_PROYECTO)
  { archivo: "eventos/les-bons-vivants-locanda-01.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-02.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-03.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-04.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-05.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-06.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-07.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-08.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-09.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-10.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-11.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-12.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-13.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-14.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-15.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-16.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-17.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-18.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-19.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-20.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-21.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-22.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-23.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-24.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },
  { archivo: "eventos/les-bons-vivants-locanda-25.jpg", categoria: "eventos", proyecto: "Les Bons Vivants, Locanda" },

  // Moonlight Pde, shot on digital compact
  { archivo: "eventos/moonlight-pde-01.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-02.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-03.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-04.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-05.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-06.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-07.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-08.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-09.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-10.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-11.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-12.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },
  { archivo: "eventos/moonlight-pde-13.jpg", categoria: "eventos", proyecto: "Moonlight Pde, shot on digital compact" },

  // La Ciudad que Sueña, Sala Verdi
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-01.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-02.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-03.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-04.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-05.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-06.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-07.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-08.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-09.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },
  { archivo: "teatro/la-ciudad-que-suena-sala-verdi-10.jpg", categoria: "teatro", proyecto: "La Ciudad que Sueña, Sala Verdi" },

  // Fundación SES, Cena de los Famosos
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-01.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-02.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-03.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-04.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-05.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-06.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-07.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-08.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-09.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-10.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-11.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },
  { archivo: "eventos/fundacion-ses-cena-de-los-famosos-12.jpg", categoria: "eventos", proyecto: "Fundación SES, Cena de los Famosos" },

  // La Montevideana en Sala Verdi
  { archivo: "teatro/la-montevideana-en-sala-verdi-01.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },
  { archivo: "teatro/la-montevideana-en-sala-verdi-02.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },
  { archivo: "teatro/la-montevideana-en-sala-verdi-03.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },
  { archivo: "teatro/la-montevideana-en-sala-verdi-04.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },
  { archivo: "teatro/la-montevideana-en-sala-verdi-05.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },
  { archivo: "teatro/la-montevideana-en-sala-verdi-06.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },
  { archivo: "teatro/la-montevideana-en-sala-verdi-07.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },
  { archivo: "teatro/la-montevideana-en-sala-verdi-08.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },
  { archivo: "teatro/la-montevideana-en-sala-verdi-09.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },
  { archivo: "teatro/la-montevideana-en-sala-verdi-10.jpg", categoria: "teatro", proyecto: "La Montevideana en Sala Verdi" },

  // Franny Glass en Sala Verdi
  { archivo: "teatro/franny-glass-en-sala-verdi-01.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-02.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-03.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-04.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-05.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-06.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-07.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-08.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-09.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-10.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },
  { archivo: "teatro/franny-glass-en-sala-verdi-11.jpg", categoria: "teatro", proyecto: "Franny Glass en Sala Verdi" },

  // Lanzamiento de temporada Sala Verdi 2026
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-01.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-02.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-03.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-04.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-05.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-06.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-07.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-08.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-09.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-10.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-11.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-12.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },
  { archivo: "teatro/lanzamiento-temporada-sala-verdi-13.jpg", categoria: "teatro", proyecto: "Lanzamiento de temporada Sala Verdi 2026" },

  // Lanzamiento Vino, Ama Rose
  { archivo: "eventos/lanzamiento-vino-ama-rose-01.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-02.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-03.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-04.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-05.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-06.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-07.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-08.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-09.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-10.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-11.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-12.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },
  { archivo: "eventos/lanzamiento-vino-ama-rose-13.jpg", categoria: "eventos", proyecto: "Lanzamiento Vino, Ama Rose" },

  // Nudd Studio Wedding
  { archivo: "eventos/nudd-studio-wedding-01.jpg", categoria: "eventos", proyecto: "Nudd Studio Wedding" },
  { archivo: "eventos/nudd-studio-wedding-02.jpg", categoria: "eventos", proyecto: "Nudd Studio Wedding" },
  { archivo: "eventos/nudd-studio-wedding-03.jpg", categoria: "eventos", proyecto: "Nudd Studio Wedding" },
  { archivo: "eventos/nudd-studio-wedding-04.jpg", categoria: "eventos", proyecto: "Nudd Studio Wedding" },
  { archivo: "eventos/nudd-studio-wedding-05.jpg", categoria: "eventos", proyecto: "Nudd Studio Wedding" },
  { archivo: "eventos/nudd-studio-wedding-06.jpg", categoria: "eventos", proyecto: "Nudd Studio Wedding" },

  // Distopía Urbana, Galería Cielo
  { archivo: "eventos/distopia-urbana-galeria-cielo-01.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },
  { archivo: "eventos/distopia-urbana-galeria-cielo-02.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },
  { archivo: "eventos/distopia-urbana-galeria-cielo-03.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },
  { archivo: "eventos/distopia-urbana-galeria-cielo-04.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },
  { archivo: "eventos/distopia-urbana-galeria-cielo-05.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },
  { archivo: "eventos/distopia-urbana-galeria-cielo-06.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },
  { archivo: "eventos/distopia-urbana-galeria-cielo-07.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },
  { archivo: "eventos/distopia-urbana-galeria-cielo-08.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },
  { archivo: "eventos/distopia-urbana-galeria-cielo-09.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },
  { archivo: "eventos/distopia-urbana-galeria-cielo-10.jpg", categoria: "eventos", proyecto: "Distopía Urbana, Galería Cielo" },

  // { archivo: "moda/ejemplo-01.jpg", categoria: "moda", proyecto: "Nombre del trabajo" },
];

// TÍTULOS EN INGLÉS: solo para los proyectos cuyo nombre cambia en inglés.
// Los que no estén acá se muestran igual en los dos idiomas.
const PROYECTOS_EN = {
  "Desfile Egreso ORT 2026": "ORT Graduation Show 2026",
  "ENTRE, Diseño de Modas ORT": "ENTRE, ORT Fashion Design",
  "Macarena Cancela, previa MoWeek": "Macarena Cancela, MoWeek preview",
  "A. del Amour, archivo": "A. del Amour, archive",
  "Espiral, cápsula diciembre 2025": "Espiral, December 2025 capsule",
  "Valentina González, video poema": "Valentina González, video poem",
  "Espiral, cápsula setiembre 2025, Maite": "Espiral, September 2025 capsule, Maite",
  "Espiral, cápsula setiembre 2025, Matías": "Espiral, September 2025 capsule, Matías",
  "Producción final, Fotografía de Moda, Casa Arbus": "Final project, Fashion Photography, Casa Arbus",
  "Juan Wauters en Sala Verdi": "Juan Wauters at Sala Verdi",
  "La Montevideana en Sala Verdi": "La Montevideana at Sala Verdi",
  "Franny Glass en Sala Verdi": "Franny Glass at Sala Verdi",
  "Lanzamiento de temporada Sala Verdi 2026": "Sala Verdi 2026 Season Launch",
  "Fundación SES, Cena de los Famosos": "Fundación SES, Celebrity Dinner",
  "Lanzamiento Vino, Ama Rose": "Ama Rose Wine Launch",
  "Distopía Urbana, Galería Cielo": "Distopía Urbana, Cielo Gallery",
};

// VIDEO DENTRO DE UN PROYECTO: aparece primero en la tira de su página.
// Archivo MP4 en /videos (menos de 25 MB). La clave es el nombre exacto del proyecto.
const VIDEOS_PROYECTO = {
  "Les Bons Vivants, Locanda": { archivo: "les-bons-vivants-locanda.mp4", poster: "les-bons-vivants-locanda.jpg" },
};

// VIDEOS: dos opciones.
// Campos opcionales: anio, rol {es, en}, direccion, nota {es, en}.
// 1) Video alojado en YouTube o Vimeo (recomendado para reels largos):
//    { tipo: "vimeo", id: "123456789", titulo: "Reel 2026" }
//    { tipo: "youtube", id: "dQw4w9WgXcQ", titulo: "Backstage" }
// 2) Clip corto en /videos (MP4, menos de 25 MB, ideal loops de 10 a 20 seg):
//    { tipo: "archivo", archivo: "reel-corto.mp4", poster: "reel-corto.jpg", titulo: "" }
const VIDEOS = [
  {
    tipo: "vimeo", id: "1196444458",
    titulo: "Arturo",
    anio: "2026",
    rol: { es: "Cámara y color", en: "Camera and color grading" },
    direccion: "Felipe Poggio",
    nota: {
      es: "Ganador de Rediseña 2026 · Selección oficial Festival Detour",
      en: "Winner, Rediseña 2026 · Official selection, Detour Festival",
    },
  },
  {
    tipo: "archivo", archivo: "berrinche.mp4", poster: "berrinche.jpg",
    titulo: "Berrinche", anio: "2026",
    rol: { es: "Cámara y color", en: "Camera and color grading" },
    direccion: "Inés Villamarzo",
  },
  { tipo: "archivo", archivo: "eterno-96.mp4", poster: "eterno-96.jpg",
    titulo: "Eterno 96",
    rol: { es: "Cámara, color y foto fija", en: "Camera, color grading and stills" },
    direccion: "Paloma Bartesaghi",
  },
];

// (No tocar) Convierte el nombre de un proyecto en su dirección: proyecto.html?p=...
function slugProyecto(nombre) {
  return (nombre || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
