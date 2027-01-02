const $ = (id) => document.getElementById(id);
const crea = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto) e.textContent = texto; return e; };

const videos = DATOS.trailers.filter((t) => /^[\w-]{11}$/.test(t.youtube || "") || /^video\/[\w-]+\.mp4$/.test(t.archivo || ""));
if (videos.length) $("lista-trailers").replaceChildren(...videos.map((t) => {
  const caja = crea("div", "trailer"), v = crea(t.archivo ? "video" : "iframe");
  if (t.archivo) { v.src = t.archivo; v.controls = true; v.preload = "none"; v.playsInline = true; v.poster = t.imagen || ""; v.setAttribute("aria-label", t.titulo || "Tráiler de Carga Gris"); }
  else { v.src = "https://www.youtube-nocookie.com/embed/" + t.youtube; v.title = t.titulo || "Tráiler de Carga Gris"; v.loading = "lazy"; v.allowFullscreen = true; v.referrerPolicy = "strict-origin-when-cross-origin"; }
  caja.append(v, crea("h3", "", t.titulo)); return caja;
}));

if (DATOS.demo.launcher) {
  const b = $("demo-boton"); b.href = DATOS.demo.launcher; b.classList.remove("apagado"); b.removeAttribute("aria-disabled"); b.setAttribute("download", ""); b.textContent = "Bajar la demo"; $("demo-boton2").style.display = "none";
  const n = $("demo-nota"); n.textContent = "Es un solo archivo pequeño: ábrelo y él baja el juego (versión " + DATOS.demo.version + "), lo actualiza solo y lo abre. Windows puede avisar de que no lo reconoce, porque no está firmado: pulsa Más información y Ejecutar de todas formas. Si prefieres los ZIP: ";
  [[DATOS.demo.enlace, "parte 1"], [DATOS.demo.enlace2, "parte 2"]].forEach(([u, t], i) => { if (!u) return; if (i) n.append(" y "); const a = document.createElement("a"); a.href = u; a.textContent = t; n.append(a); }); n.append(".");
} else if (/^https:\/\//.test(DATOS.demo.enlace)) {
  const b = $("demo-boton"); b.href = DATOS.demo.enlace; b.classList.remove("apagado"); b.removeAttribute("aria-disabled"); b.textContent = DATOS.demo.enlace2 ? "Bajar parte 1" : "Jugar gratis";
  if (DATOS.demo.enlace2) { const c = $("demo-boton2"); c.href = DATOS.demo.enlace2; c.hidden = false; c.textContent = "Bajar parte 2"; }
  $("demo-nota").textContent = "Versión " + DATOS.demo.version + (DATOS.demo.peso ? ", " + DATOS.demo.peso : "") + ". Baja las dos partes y extráelas en la misma carpeta; después abre CenizaCero.exe. Windows puede avisar de que no reconoce la aplicación, porque no está firmada.";
}

const C = DATOS.completo; $("precio").textContent = C.precio; $("precio-nota").textContent = C.nota;
if (/^https:\/\//.test(C.enlace)) { const b = $("compra-boton"); b.href = C.enlace; b.classList.remove("apagado"); b.removeAttribute("aria-disabled"); b.textContent = "Comprar el juego"; $("compra-nota").textContent = "Pago seguro en la tienda. Nosotros no vemos los datos de tu tarjeta."; }
else $("compra-nota").textContent = "Todavía no está a la venta. Seguimos metiéndole cosas. Mientras tanto, la demo es gratis.";

// Reseñas: solo las reales y aprobadas. Se escriben como texto, nunca como código.
const estrellas = (n) => "★".repeat(n) + "☆".repeat(5 - n);
const pintaResenas = (lista) => {
  if (!lista.length) return;
  const n = lista.length, media = lista.reduce((s, r) => s + r.nota, 0) / n;
  $("media-cifra").textContent = media.toFixed(1).replace(".", ",") + " de 5"; $("media-estrellas").textContent = estrellas(Math.round(media)); $("media-total").textContent = n === 1 ? "1 reseña" : n + " reseñas";
  $("media-barras").hidden = false;
  $("media-barras").replaceChildren(...[5, 4, 3, 2, 1].map((v) => { const c = lista.filter((r) => r.nota === v).length, li = crea("li"), b = crea("i"), f = crea("b"); f.style.width = (100 * c / n) + "%"; b.append(f); li.append(crea("span", "", v + " ★"), b, crea("span", "", String(c))); return li; }));
  $("lista-resenas").replaceChildren(...lista.map((r) => { const a = crea("article", "resena"), e = crea("span", "", estrellas(r.nota)); e.setAttribute("role", "img"); e.setAttribute("aria-label", r.nota + " de 5 estrellas"); a.append(crea("b", "", r.nombre), e, crea("p", "", r.texto)); return a; }));
};
const propias = (DATOS.resenas || []).filter((r) => r.nombre && r.texto && Number.isInteger(r.nota) && r.nota >= 1 && r.nota <= 5);
pintaResenas(propias);
fetch("https://api.github.com/repos/" + DATOS.repositorio + "/issues?state=all&labels=publicada&per_page=50").then((r) => r.ok ? r.json() : []).then((l) => {
  const git = l.filter((i) => !i.pull_request && i.body).map((i) => { const m = i.body.replace(/\r/g, "").match(/^Nombre: (.*)\nNota: ([1-5])\/5\n+([\s\S]+)$/); return m && { nombre: m[1], nota: +m[2], texto: m[3].trim() }; }).filter(Boolean);
  pintaResenas([...propias, ...git]);
}).catch(() => {});

const porCorreo = /^[\w-]{16,}$/.test(DATOS.formulario || "");
$("aviso-resena").textContent = porCorreo ? "La leemos antes de mostrarla aquí. Publicamos las buenas y las malas, menos insultos y spam." : "Por ahora se envía desde GitHub, con una cuenta gratuita, y tu usuario será público. Publicamos las buenas y las malas, menos insultos y spam.";
$("form-resena").addEventListener("submit", async (e) => {
  e.preventDefault(); const f = e.target, d = new FormData(f), boton = $("enviar-resena"), aviso = $("aviso-resena"); if (d.get("_honey")) return;
  const nombre = d.get("nombre").trim(), nota = d.get("nota"), texto = d.get("texto").trim();
  if (!porCorreo) { window.open("https://github.com/" + DATOS.repositorio + "/issues/new?title=" + encodeURIComponent("Reseña de " + nombre) + "&body=" + encodeURIComponent("Nombre: " + nombre + "\nNota: " + nota + "/5\n\n" + texto), "_blank", "noopener"); return; }
  boton.disabled = true; aviso.textContent = "Enviando...";
  try {
    const r = await fetch("https://formsubmit.co/ajax/" + DATOS.formulario, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ _subject: "Reseña de Carga Gris: " + nota + "/5", Nombre: nombre, Nota: nota + "/5", Texto: texto }) });
    const o = await r.json(); if (!r.ok || String(o.success) !== "true") throw 0;
    f.reset(); aviso.textContent = "¡Gracias! Nos llegó. La leemos y la subimos.";
  } catch { aviso.textContent = "No se pudo enviar. Tu texto sigue aquí: prueba otra vez en un momento."; }
  boton.disabled = false;
});
