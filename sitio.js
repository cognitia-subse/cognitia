/* Arma la web a partir de contenido.js. No hace falta tocar este archivo para cambiar textos. */
(() => {
const C = CONTENIDO;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const externo = url => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
const txt = (sel, t) => { const el = $(sel); if (el) el.textContent = t; };

/* ---------- Inicio ---------- */
txt("#inicio-bajada", C.inicio.bajada);
set("#inicio-ideas", C.inicio.manifiestoBreve.map(i => `<li><div><h3>${esc(i.titulo)}</h3><p>${esc(i.texto)}</p></div></li>`).join(""));
txt("#hallazgos-bajada", C.inicio.hallazgosBajada);
set("#inicio-hallazgos", C.inicio.hallazgos.map(h => `
  <a class="hallazgo" href="${esc(h.destino)}">
    <span class="hallazgo__dato">${esc(h.dato)}</span>
    <p>${esc(h.texto)}</p>
    <span class="hallazgo__origen">${esc(h.origen)}</span>
  </a>`).join(""));
set("#inicio-lineas", C.lineas.map(l => `
  <a class="linea ${l.color}" href="#${l.id}">
    <h3>${esc(l.nombre)}</h3>
    <div><p>${esc(l.texto)}</p><p class="linea__ir" style="margin-top:14px">Conocé más</p></div>
  </a>`).join(""));
set("#inicio-recorrido", C.inicio.recorrido.map(r => `<li class="hito"><time>${esc(r.fecha)}</time><p>${esc(r.texto)}</p></li>`).join(""));
const persona = p => `
  <div class="persona">
    <div class="persona__img"><img src="${esc(p.imagen)}" alt="Ilustración de ${esc(p.nombre)}" loading="lazy"></div>
    ${p.area ? `<h3>${esc(p.nombre)}</h3><p>${esc(p.area)}</p>` : `<span class="oculto">${esc(p.nombre)}</span>`}
  </div>`;
set("#inicio-equipo", C.equipo.map(persona).join(""));
set("#inicio-colaboradores", C.colaboradores.map(persona).join(""));

/* ---------- Llamado al final de cada línea ---------- */
document.querySelectorAll("[data-llamado]").forEach(el => el.innerHTML = `
  <div class="llamado">
    <h2>¿Lo llevamos a tu <span>equipo</span>?</h2>
    <div>
      <p>Respondé cuatro preguntas y te sugerimos cómo trabajar juntos.</p>
      <button class="btn btn--principal" data-abrir-diagnostico>Llevá CognitIA a tu equipo</button>
    </div>
  </div>`);

/* ---------- Laboratorio ---------- */
txt("#lab-bajada", C.laboratorio.bajada);
set("#lab-formatos", C.laboratorio.formatos.map(f => `<div class="ficha"><h3>${esc(f.nombre)}</h3><p>${esc(f.texto)}</p></div>`).join(""));
set("#lab-bitacora", C.laboratorio.bitacora.map(e => `
  <article class="entrada ${e.imagen ? "" : "entrada--sin-imagen"}">
    ${e.imagen ? `<div class="entrada__img"><img src="${esc(e.imagen)}" alt="" loading="lazy"></div>` : ""}
    <div class="entrada__cuerpo">
      <time>${esc(e.fecha)}</time>
      <h3>${esc(e.titulo)}</h3>
      <p>${esc(e.texto)}</p>
      ${e.hallazgo ? `<div class="entrada__hallazgo"><strong>¿Qué encontramos?</strong>${esc(e.hallazgo)}</div>` : ""}
      ${e.link ? `<a class="btn" href="${esc(e.link)}"${externo(e.link)}>${esc(e.textoLink)}</a>` : ""}
    </div>
  </article>`).join(""));

/* ---------- Charla ---------- */
txt("#charla-titulo", C.charla.titulo);
txt("#charla-meta", `${C.charla.fecha}. ${C.charla.lugar}.`);
set("#charla-cuerpo", C.charla.parrafos.map(p => `<p>${esc(p)}</p>`).join(""));
set("#charla-galeria", C.charla.fotos.map((f, i) => `<button data-foto="${i}" aria-label="Ampliar foto: ${esc(f.alt)}"><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy"></button>`).join(""));
$("#charla-kit").href = C.charla.kit;
const visor = $("#visor");
$("#charla-galeria").addEventListener("click", e => {
  const b = e.target.closest("[data-foto]"); if (!b) return;
  const f = C.charla.fotos[+b.dataset.foto];
  visor.querySelector("img").src = f.src; visor.querySelector("img").alt = f.alt; visor.querySelector("p").textContent = f.alt;
  visor.showModal();
});
visor.addEventListener("click", () => visor.close());

/* ---------- Observatorio ---------- */
txt("#obs-bajada", C.observatorio.bajada);
set("#obs-analizamos", C.observatorio.analizamos.map(a => `<div class="ficha"><h3>${esc(a.nombre)}</h3><p>${esc(a.texto)}</p></div>`).join(""));
set("#obs-pasos", C.observatorio.pasos.map(p => `<li>${esc(p)}</li>`).join(""));

/* ---------- Recursos ---------- */
txt("#rec-bajada", C.recursos.bajada);
txt("#prompt-titulo", C.recursos.prompt.titulo);
txt("#prompt-bajada", C.recursos.prompt.bajada);
txt("#prompt-texto", C.recursos.prompt.texto);
$("#prompt-copiar").addEventListener("click", async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(C.recursos.prompt.texto); }
  catch {
    const r = document.createRange(); r.selectNodeContents($("#prompt-texto"));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    b.textContent = "Seleccionado: copialo con Ctrl+C"; return;
  }
  b.textContent = "¡Copiado!"; b.classList.add("copiado");
  setTimeout(() => { b.textContent = "Copiar prompt"; b.classList.remove("copiado"); }, 2200);
});
const colorTipo = { Lectura: "verde", Video: "rosa", Brief: "amarillo", Kit: "magenta" };
const tipos = ["Todos", ...new Set(C.recursos.lista.map(r => r.tipo))];
let filtro = "Todos";
const plural = t => t === "Todos" ? t : (t === "Lectura" ? "Lecturas" : t + "s");
function pintarRecursos(){
  set("#rec-filtros", tipos.map(t => `<button class="filtro" aria-pressed="${t === filtro}" data-tipo="${esc(t)}">${esc(plural(t))}</button>`).join(""));
  set("#rec-lista", C.recursos.lista.filter(r => filtro === "Todos" || r.tipo === filtro).map(r => `
    <li class="recurso"><a href="${esc(r.link)}"${externo(r.link)}>
      <span class="recurso__tipo"><span class="sticker ${colorTipo[r.tipo] || "amarillo"}">${esc(r.tipo)}</span></span>
      <span class="recurso__titulo">${esc(r.titulo)}<span class="recurso__desc">${esc(r.descripcion)}</span></span>
      <span class="recurso__fuente">${esc(r.fuente)}</span>
    </a></li>`).join(""));
}
$("#rec-filtros").addEventListener("click", e => { const b = e.target.closest("[data-tipo]"); if (b){ filtro = b.dataset.tipo; pintarRecursos(); } });
pintarRecursos();

/* ---------- Manifiesto ---------- */
const S = C.manifiesto;
set("#slides-pista", S.map((s, i) => {
  const logo = i === 0;
  return `
  <section class="slide fondo-${s.fondo} ${logo ? "slide--logo" : ""}" aria-label="${i + 1} de ${S.length}" ${i ? 'aria-hidden="true"' : ""}>
    <div class="slide__contenido">
      ${s.etiqueta ? `<span class="sticker slide__etiqueta ${s.fondo === "amarillo" ? "magenta" : "amarillo"}" ${s.fondo === "amarillo" ? 'style="color:#fff"' : ""}>${esc(s.etiqueta)}</span>` : ""}
      <h2>${logo ? 'COGNIT<span>IA</span>' : esc(s.titulo)}</h2>
      ${s.texto ? `<p class="slide__texto">${esc(s.texto)}</p>` : ""}
      ${s.lista ? `<ul>${s.lista.map(l => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
      ${s.columnas ? `<div class="slide__columnas">${s.columnas.map(c => `<div><h3>${esc(c.titulo)}</h3><p>${esc(c.texto)}</p></div>`).join("")}</div>` : ""}
      ${s.datos ? `<div class="slide__datos">${s.datos.map(d => `<div><strong>${esc(d.numero)}</strong><p>${esc(d.texto)}</p></div>`).join("")}</div>` : ""}
      ${s.final ? `<button class="btn btn--principal" data-abrir-diagnostico>Llevá CognitIA a tu equipo</button>` : ""}
    </div>
  </section>`;
}).join(""));
set("#slides-puntos", S.map((_, i) => `<button aria-label="Ir a la diapositiva ${i + 1}" data-ir="${i}"></button>`).join(""));
const slides = document.querySelectorAll(".slide"), puntos = document.querySelectorAll("#slides-puntos button");
const marco = $("#slides");
let actual = 0;
function irA(n){
  actual = Math.max(0, Math.min(S.length - 1, n));
  slides.forEach((s, i) => { s.classList.toggle("actual", i === actual); s.classList.toggle("antes", i < actual); s.setAttribute("aria-hidden", i !== actual); });
  puntos.forEach((p, i) => i === actual ? p.setAttribute("aria-current", "step") : p.removeAttribute("aria-current"));
  marco.className = "slides activa fondo-" + S[actual].fondo;
  $("#slide-ant").disabled = actual === 0; $("#slide-sig").disabled = actual === S.length - 1;
}
$("#slide-ant").addEventListener("click", () => irA(actual - 1));
$("#slide-sig").addEventListener("click", () => irA(actual + 1));
$("#slides-puntos").addEventListener("click", e => { const b = e.target.closest("[data-ir]"); if (b) irA(+b.dataset.ir); });
addEventListener("keydown", e => {
  if (!marco.classList.contains("activa") || document.querySelector("dialog[open]")) return;
  if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); irA(actual + 1); }
  if (e.key === "ArrowLeft") irA(actual - 1);
  if (e.key === "Escape") location.hash = "inicio";
});
let x0 = null;
marco.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
marco.addEventListener("touchend", e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) irA(actual + (d < 0 ? 1 : -1)); x0 = null; });

/* ---------- Navegación por vistas ---------- */
const vistas = ["inicio", "laboratorio", "observatorio", "recursos", "manifiesto", "charla-ia-sin-humo"];
const navLinks = $("#nav-links");
function mostrar(){
  let v = location.hash.slice(1) || "inicio";
  let ancla = null;
  if (!vistas.includes(v)) { ancla = document.getElementById(v); v = ancla ? ancla.closest("[data-vista]")?.dataset.vista || "inicio" : "inicio"; }
  document.querySelectorAll("main [data-vista]").forEach(el => el.classList.toggle("activa", el.dataset.vista === v));
  const esManif = v === "manifiesto";
  if (esManif) { irA(0); document.body.style.overflow = "hidden"; }
  else { marco.className = "slides"; document.body.style.overflow = ""; }
  navLinks.querySelectorAll("a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + (v === "charla-ia-sin-humo" ? "laboratorio" : v)));
  navLinks.querySelectorAll("a[aria-current]").forEach(a => a.setAttribute("aria-current", "page"));
  navLinks.classList.remove("abierto"); $("#nav-menu").setAttribute("aria-expanded", "false");
  if (ancla) ancla.scrollIntoView(); else scrollTo(0, 0);
  const titulos = { inicio: "Pensar antes de delegar", laboratorio: "Laboratorio", observatorio: "Observatorio", recursos: "Recursos", manifiesto: "Manifiesto", "charla-ia-sin-humo": "IA sin humo" };
  document.title = `CognitIA | ${titulos[v]}`;
}
addEventListener("hashchange", mostrar);
mostrar();
$("#nav-menu").addEventListener("click", e => { const abierto = navLinks.classList.toggle("abierto"); e.currentTarget.setAttribute("aria-expanded", abierto); });
addEventListener("scroll", () => $("#nav").classList.toggle("con-borde", scrollY > 10), { passive: true });

/* ---------- Autodiagnóstico ---------- */
const D = DIAGNOSTICO, P = D.preguntas;
const dlg = $("#diagnostico"), caja = $("#diag-contenido");
let paso = 0, resp = {};
document.addEventListener("click", e => { if (e.target.closest("[data-abrir-diagnostico]")) { paso = 0; resp = {}; pintarPaso(); dlg.showModal(); } });
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
const arriba = pct => `<div class="diag__arriba"><div class="diag__progreso" aria-hidden="true"><span style="width:${pct}%"></span></div><button class="diag__cerrar" aria-label="Cerrar" data-cerrar>×</button></div>`;
function pintarPaso(){
  const q = P[paso], el = resp[q.id] || [], tipo = q.multiple ? "checkbox" : "radio";
  caja.innerHTML = `${arriba(paso / P.length * 100)}
    <p class="diag__paso">Pregunta ${paso + 1} de ${P.length}</p>
    <h2 id="diag-titulo">${esc(q.titulo)}</h2>
    ${q.ayuda ? `<p class="diag__ayuda">${esc(q.ayuda)}</p>` : ""}
    <fieldset class="opciones"><legend class="oculto">${esc(q.titulo)}</legend>
      ${q.opciones.map((o, i) => `<label class="opcion"><input type="${tipo}" name="op" value="${i}" ${el.includes(i) ? "checked" : ""}>${esc(o.texto)}</label>`).join("")}
    </fieldset>
    <div class="diag__abajo">
      <button class="btn" data-atras ${paso === 0 ? 'style="visibility:hidden"' : ""}>Atrás</button>
      <button class="btn btn--principal" data-seguir ${el.length ? "" : "disabled"}>${paso === P.length - 1 ? "Ver resultado" : "Siguiente"}</button>
    </div>`;
}
caja.addEventListener("change", e => {
  if (e.target.name !== "op") return;
  const q = P[paso];
  resp[q.id] = [...caja.querySelectorAll('input[name="op"]:checked')].map(i => +i.value);
  caja.querySelector("[data-seguir]").disabled = !resp[q.id].length;
  if (!q.multiple) setTimeout(seguir, 220);
});
function seguir(){ paso < P.length - 1 ? (paso++, pintarPaso()) : pintarResultado(); }
caja.addEventListener("click", e => {
  if (e.target.closest("[data-cerrar]")) return dlg.close();
  if (e.target.closest("[data-atras]")) { paso = Math.max(0, paso - 1); return pintarPaso(); }
  if (e.target.closest("[data-seguir]")) return seguir();
  if (e.target.closest("[data-reiniciar]")) { paso = 0; resp = {}; return pintarPaso(); }
});
function calcular(){
  let o = 0, l = 0;
  P.forEach(q => (resp[q.id] || []).forEach(i => { o += q.opciones[i].suma.obs || 0; l += q.opciones[i].suma.lab || 0; }));
  return o - l >= 2 ? "obs" : l - o >= 2 ? "lab" : "mix";
}
const resumen = () => P.map(q => `${q.titulo} ${(resp[q.id] || []).map(i => q.opciones[i].texto).join(", ")}`).join(" | ");
function pintarResultado(){
  const r = D.resultados[calcular()], demo = !GOOGLE_FORM.accion;
  caja.innerHTML = `${arriba(100)}
    <div class="resultado ${r.color}"><p class="resultado__etiqueta">Te recomendamos</p><h3 id="diag-titulo">${esc(r.nombre)}</h3><p><strong>${esc(r.formato)}.</strong> ${esc(r.texto)}</p></div>
    <form class="formulario" id="form-pedido" novalidate>
      <h2>Dejanos tus datos y te escribimos</h2>
      <label class="campo">Nombre<input name="nombre" autocomplete="name" required></label>
      <label class="campo">Área o equipo<input name="area" required></label>
      <label class="campo">Mail<input name="mail" type="email" autocomplete="email" required></label>
      <label class="campo">¿Algo más que quieras contarnos? (opcional)<textarea name="comentario"></textarea></label>
      ${demo ? `<p class="aviso">Prototipo: el formulario todavía no está conectado a Google Forms, así que los datos no se envían.</p>` : ""}
      <div class="diag__abajo"><button type="button" class="btn" data-reiniciar>Volver a empezar</button><button class="btn btn--principal" type="submit">Enviar pedido</button></div>
    </form>`;
  $("#form-pedido").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target;
    const faltan = [...f.querySelectorAll("[required]")].filter(i => !i.value.trim() || (i.type === "email" && !i.checkValidity()));
    f.querySelectorAll(".error").forEach(i => i.classList.remove("error"));
    if (faltan.length) { faltan.forEach(i => i.classList.add("error")); faltan[0].focus(); return; }
    const datos = { nombre: f.nombre.value, area: f.area.value, mail: f.mail.value, comentario: f.comentario.value, resultado: r.nombre, respuestas: resumen() };
    const cierre = (t, p) => caja.innerHTML = `${arriba(100)}<h2>${t}</h2><p>${p}</p><div class="diag__abajo"><span></span><button class="btn btn--principal" data-cerrar>Cerrar</button></div>`;
    if (demo) return cierre("Así se vería el envío", `En la versión publicada, este pedido llega a la planilla de CognitIA con el resultado <strong>${esc(r.nombre)}</strong> y todas las respuestas. En este prototipo no se envió nada.`);
    const cuerpo = new URLSearchParams();
    Object.entries(GOOGLE_FORM.campos).forEach(([k, entry]) => { if (entry) cuerpo.append(entry, datos[k]); });
    try {
      await fetch(GOOGLE_FORM.accion, { method: "POST", mode: "no-cors", body: cuerpo });
      cierre(`¡Gracias, ${esc(datos.nombre)}!`, `Recibimos tu pedido. Te escribimos a ${esc(datos.mail)} para coordinar.`);
    } catch {
      f.insertAdjacentHTML("beforeend", `<p class="aviso">No pudimos enviar el pedido. Revisá tu conexión y probá de nuevo.</p>`);
    }
  });
}
})();
