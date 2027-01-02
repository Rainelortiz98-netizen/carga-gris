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
  demo: { launcher: "launcher/CargaGris.exe", version: "0.14", enlace: "https://github.com/Rainelortiz98-netizen/carga-gris/releases/download/demo-0.14/CargaGris_Demo_0.14_parte1.zip", enlace2: "https://github.com/Rainelortiz98-netizen/carga-gris/releases/download/demo-0.14/CargaGris_Demo_0.14_parte2.zip", peso: "3,8 GB en total" },

  // JUEGO COMPLETO: precio y enlace de la tienda. Sin enlace, el botón dice "Próximamente".
  completo: { precio: "$9.99", nota: "Próximamente. Precio de lanzamiento, en dólares", enlace: "" },

  // RESEÑAS REALES ya aprobadas, buenas y malas. Una por línea, sin cambiar lo que escribió la persona:
  // { nombre: "Apodo", nota: 4, texto: "Lo que escribió", fecha: "2027-01-05" },
  resenas: [
  ],

  // FORMULARIO: código que da FormSubmit. Mientras esté vacío, las reseñas se envían por GitHub.
  formulario: "",

  // Repositorio donde llegan las reseñas. Solo se ven las que tengan la etiqueta "publicada".
  repositorio: "Rainelortiz98-netizen/carga-gris",
};
