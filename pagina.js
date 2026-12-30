const $ = (id) => document.getElementById(id);
const crea = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto) e.textContent = texto; return e; };

const videos = DATOS.trailers.filter((t) => /^[\w-]{11}$/.test(t.youtube || "") || /^video\/[\w-]+\.mp4$/.test(t.archivo || ""));
if (videos.length) $("lista-trailers").replaceChildren(...videos.map((t) => {
  const caja = crea("div", "trailer"), v = crea(t.archivo ? "video" : "iframe");
  if (t.archivo) { v.src = t.archivo; v.controls = true; v.preload = "none"; v.playsInline = true; v.poster = t.imagen || ""; v.setAttribute("aria-label", t.titulo || "Tráiler de Carga Gris"); }
  else { v.src = "https://www.youtube-nocookie.com/embed/" + t.youtube; v.title = t.titulo || "Tráiler de Carga Gris"; v.loading = "lazy"; v.allowFullscreen = true; v.referrerPolicy = "strict-origin-when-cross-origin"; }
  caja.append(v, crea("h3", "", t.titulo)); return caja;
}));

if (/^https:\/\//.test(DATOS.demo.enlace)) {
  const b = $("demo-boton"); b.href = DATOS.demo.enlace; b.classList.remove("apagado"); b.removeAttribute("aria-disabled"); b.textContent = "Jugar gratis";
  $("demo-nota").textContent = "Versión " + DATOS.demo.version + (DATOS.demo.peso ? ", " + DATOS.demo.peso : "") + ". Extrae el ZIP entero antes de abrir CenizaCero.exe. Windows puede avisar de que no reconoce la aplicación, porque no está firmada.";
}

const C = DATOS.completo; $("precio").textContent = C.precio; $("precio-nota").textContent = C.nota;
if (/^https:\/\//.test(C.enlace)) { const b = $("compra-boton"); b.href = C.enlace; b.classList.remove("apagado"); b.removeAttribute("aria-disabled"); b.textContent = "Comprar el juego"; $("compra-nota").textContent = "Pago seguro en la tienda. Nosotros no vemos los datos de tu tarjeta."; }
else $("compra-nota").textContent = "Todavía no está a la venta. Seguimos metiéndole cosas. Mientras tanto, la demo es gratis.";

// Reseñas: solo las que tienen la etiqueta "publicada". Se escriben como texto, nunca como código.
fetch("https://api.github.com/repos/" + DATOS.repositorio + "/issues?state=all&labels=publicada&per_page=50").then((r) => r.ok ? r.json() : []).then((l) => {
  const buenas = l.filter((i) => !i.pull_request && i.body).map((i) => {
    const m = i.body.replace(/\r/g, "").match(/^Nombre: (.*)\nNota: ([1-5])\/5\n+([\s\S]+)$/); if (!m) return null;
    const a = crea("article", "resena"); a.append(crea("b", "", m[1]), crea("span", "", m[2] + " de 5"), crea("p", "", m[3].trim())); return a;
  }).filter(Boolean);
  if (buenas.length) $("lista-resenas").replaceChildren(...buenas);
}).catch(() => {});

$("form-resena").addEventListener("submit", (e) => {
  e.preventDefault(); const d = new FormData(e.target);
  const cuerpo = "Nombre: " + d.get("nombre").trim() + "\nNota: " + d.get("nota") + "/5\n\n" + d.get("texto").trim();
  window.open("https://github.com/" + DATOS.repositorio + "/issues/new?title=" + encodeURIComponent("Reseña de " + d.get("nombre").trim()) + "&body=" + encodeURIComponent(cuerpo), "_blank", "noopener");
});
