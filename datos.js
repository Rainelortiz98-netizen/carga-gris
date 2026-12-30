// AQUÍ SE CAMBIA LA PÁGINA. Guarda el archivo en GitHub y en un par de minutos la web se actualiza sola.
const DATOS = {
  // TRÁILERS: pon uno por línea, entre los corchetes. "youtube" es el código del vídeo:
  // de https://www.youtube.com/watch?v=ABC123xyz_0 el código es ABC123xyz_0
  // Ejemplo:  { titulo: "Tráiler de anuncio", youtube: "ABC123xyz_0" },
  // También puede ser un vídeo guardado en esta página: { titulo: "...", archivo: "video/nombre.mp4", imagen: "img/nombre.jpg" },
  trailers: [
    { titulo: "Tráiler de la versión 0.9", archivo: "video/trailer-09.mp4", imagen: "img/atardecer.jpg" },
    { titulo: "Tráiler de la versión 0.4", archivo: "video/trailer-04.mp4", imagen: "img/trailer-04.jpg" },
  ],

  // DEMO: el enlace de descarga del ZIP y lo que pesa.
  demo: { version: "0.4", enlace: "https://github.com/Rainelortiz98-netizen/carga-gris/releases/download/demo-0.4/CargaGris_Demo_0.4.zip", peso: "1,4 GB" },

  // JUEGO COMPLETO: precio y enlace de la tienda. Sin enlace, el botón dice "A la venta muy pronto".
  completo: { precio: "$11.99", nota: "Precio de lanzamiento, en dólares. Después costará $25.99", enlace: "" },

  // Repositorio donde llegan las reseñas. Solo se ven las que tengan la etiqueta "publicada".
  repositorio: "Rainelortiz98-netizen/carga-gris",
};
