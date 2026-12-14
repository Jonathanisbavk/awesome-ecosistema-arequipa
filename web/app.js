// Directorio: lee data/ecosistema_arequipa.json, la misma fuente que el README.
const CATS = [ // valor en data, título, icono
  ['universidad', 'Universidades', 'aprender'],
  ['instituto/escuela técnica', 'Institutos y escuelas técnicas', 'instituto'],
  ['incubadora/aceleradora', 'Incubadoras y aceleradoras', 'emprender'],
  ['entidad pública/programa público', 'Estado y programas', 'estado'],
  ['fondo/inversión', 'Fondos e inversión', 'fondos'],
  ['comunidad tech', 'Comunidades tech', 'comunidad'],
  ['evento recurrente', 'Eventos', 'eventos'],
  ['espacio de innovación (hub/coworking/fablab)', 'Espacios de innovación', 'espacios'],
  ['startup', 'Startups', 'startups'],
  ['oficina universitaria de innovación/transferencia', 'Oficinas de innovación universitaria', 'laboratorio'],
  ['fundación/ONG', 'Fundaciones', 'fundacion'],
  ['gremio/cámara', 'Cámaras y gremios', 'gremio'],
  ['red', 'Redes', 'red'],
  ['medio local', 'Medios', 'medios'],
].map(([id, t, e]) => ({ id, t, e, s: slug(t) }));
const C = t => CATS.find(c => c.t === t).id;

// Pestañas: agrupan las 14 categorías por lo que la persona quiere hacer.
const GRUPOS = [
  { s: 'emprender', t: 'Emprender', e: 'emprender', cats: [C('Incubadoras y aceleradoras'), C('Estado y programas'), C('Fondos e inversión')] },
  { s: 'aprender', t: 'Aprender', e: 'aprender', cats: [C('Universidades'), C('Institutos y escuelas técnicas')] },
  { s: 'comunidad', t: 'Comunidad', e: 'comunidad', cats: [C('Comunidades tech'), C('Eventos')] },
  { s: 'espacios', t: 'Espacios', e: 'espacios', cats: [C('Espacios de innovación')] },
  { s: 'startups', t: 'Startups', e: 'startups', cats: [C('Startups')] },
  { s: 'alianzas', t: 'Alianzas', e: 'alianzas', cats: [C('Oficinas de innovación universitaria'), C('Fundaciones'), C('Cámaras y gremios'), C('Redes')] },
  { s: 'medios', t: 'Medios', e: 'medios', cats: [C('Medios')] },
];
const FILAS = [ // título, destino
  ['Startups de Arequipa', { cat: C('Startups') }],
  ['Incubadoras para lanzar tu idea', { cat: C('Incubadoras y aceleradoras') }],
  ['Comunidades tech para conectar', { cat: C('Comunidades tech') }],
  ['Espacios para trabajar y prototipar', { cat: C('Espacios de innovación') }],
  ['Eventos del ecosistema', { cat: C('Eventos') }],
  ['Universidades', { cat: C('Universidades') }],
  ['Institutos y escuelas técnicas', { cat: C('Institutos y escuelas técnicas') }],
  ['Programas y apoyo del Estado', { cat: C('Estado y programas') }],
  ['Fundaciones, gremios, redes y oficinas de innovación', { grupo: 'alianzas' }],
  ['Medios que cuentan la región', { cat: C('Medios') }],
];
const ATAJOS = [ // lo que se ve al abrir «Qué buscas» sin escribir
  ['espacios', 'Un lugar para trabajar', 'Coworkings, hubs y fab labs', { cat: C('Espacios de innovación') }],
  ['emprender', 'Apoyo para mi idea', 'Incubadoras y aceleradoras', { cat: C('Incubadoras y aceleradoras') }],
  ['comunidad', 'Gente de tecnología', 'Comunidades y grupos activos', { cat: C('Comunidades tech') }],
  ['eventos', 'Un evento para ir', 'Festivales, hackatones y game jams', { cat: C('Eventos') }],
  ['aprender', 'Dónde estudiar', 'Universidades e institutos', { grupo: 'aprender' }],
];
const DISTRITOS = [ // los datos traen el distrito con notas; aquí se unifica
  [/bustamante/i, 'José Luis Bustamante y Rivero'], [/^cayma/i, 'Cayma'], [/cerro colorado/i, 'Cerro Colorado'],
  [/^yanahuara/i, 'Yanahuara'], [/sachaca/i, 'Sachaca'], [/selva alegre/i, 'Alto Selva Alegre'], [/majes/i, 'Majes'],
  [/v[ií]tor/i, 'Vítor'], [/cercado|vallecito|san l[aá]zaro/i, 'Cercado'],
];
const NOMBRES_DIST = DISTRITOS.map(d => d[1]).sort((a, b) => a.localeCompare(b, 'es'));
const ISSUE = 'https://github.com/crafter-station/awesome-ecosistema-arequipa/issues/new';
const CIUDAD = [[-16.445, -71.585], [-16.365, -71.495]];
const PASO = 24;
// Iconos de línea para los controles: Phosphor (MIT), en iconos.svg.
const ico = n => `<svg class="i" aria-hidden="true"><use href="iconos.svg#${n}"/></svg>`;
// Iconos 3D animados de los temas: una fila de iconos3d.webp por icono (se generan con scripts/iconos_3d.html).
const FILA3D = ['explorar', 'emprender', 'aprender', 'comunidad', 'espacios', 'startups', 'alianzas', 'medios', 'instituto', 'estado', 'fondos', 'eventos', 'laboratorio', 'fundacion', 'gremio', 'red', 'lugar'];
const i3d = n => `<span class="i3d" style="--fila:${FILA3D.indexOf(n)}" aria-hidden="true"></span>`;

// ---------- utilidades ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
function plano(s) { return String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function slug(s) { return plano(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
const url = s => { const u = String(s ?? '').trim().split(' ')[0]; return /^https?:\/\//.test(u) ? u : ''; };
const fecha = s => {
  const d = new Date(`${s}T12:00:00`);
  return isNaN(d) ? '' : d.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' });
};
const actoresN = n => `${n} ${n === 1 ? 'actor' : 'actores'}`;
const cat = id => CATS.find(c => c.id === id);
const ancho = matchMedia('(min-width:1024px)');
const ir = o => esc(JSON.stringify(o));
let reloj;
function avisar(t) {
  if ($('ficha').open) $('ficha').append($('aviso')); // dentro del diálogo, para verse por encima
  $('aviso').textContent = t;
  $('aviso').classList.add('ver');
  clearTimeout(reloj);
  reloj = setTimeout(() => $('aviso').classList.remove('ver'), 2200);
}

// ---------- estado (vive en la URL: se puede compartir y volver atrás) ----------
const VACIO = { q: '', grupo: '', cat: '', dist: '', guardados: false, mapa: false };
let actores = [], estado = { ...VACIO }, visibles = PASO, pintado = null, guardados = new Set();
try { guardados = new Set(JSON.parse(localStorage.getItem('guardados') ?? '[]')); } catch {}

function leerUrl() {
  const p = new URLSearchParams(location.search), c = CATS.find(c => c.s === p.get('categoria'));
  return { q: p.get('q') ?? '', cat: c?.id ?? '', guardados: p.has('guardados'), mapa: p.get('vista') === 'mapa',
    grupo: GRUPOS.find(g => c ? g.cats.includes(c.id) : g.s === p.get('para'))?.s ?? '',
    dist: NOMBRES_DIST.find(d => slug(d) === p.get('distrito')) ?? '' };
}
function aUrl(e) {
  const p = new URLSearchParams();
  if (e.q) p.set('q', e.q);
  if (e.cat) p.set('categoria', cat(e.cat).s); else if (e.grupo) p.set('para', e.grupo);
  if (e.dist) p.set('distrito', slug(e.dist));
  if (e.guardados) p.set('guardados', '1');
  if (e.mapa) p.set('vista', 'mapa');
  return location.pathname + (p.size ? `?${p}` : '');
}
/** Cambia parte del estado, deja huella en el historial y vuelve arriba. */
function navegar(cambio) {
  const e = { ...estado, ...cambio };
  if (e.cat) e.grupo = GRUPOS.find(g => g.cats.includes(e.cat)).s;
  if (aUrl(e) !== location.pathname + location.search) history.pushState(null, '', aUrl(e));
  estado = e;
  const volver = { tipo: 'b-tipo', dist: 'b-dist' }[abierto];
  cerrarPop();
  pintar();
  if (volver) $(volver).focus({ preventScroll: true });
  scrollTo(0, 0);
}
const esInicio = e => !(e.q || e.grupo || e.cat || e.dist || e.guardados || e.mapa);
function filtrar(e) {
  const palabras = plano(e.q).split(/[^a-z0-9]+/).filter(Boolean);
  const cats = e.cat ? [e.cat] : GRUPOS.find(g => g.s === e.grupo)?.cats;
  return actores.filter(a => (!cats || cats.includes(a.categoria)) && (!e.dist || a.dist === e.dist)
    && (!e.guardados || guardados.has(a.slug)) && palabras.every(x => a.texto.includes(x.length < 3 ? ` ${x}` : x))); // «ia» no debe encontrar «universitaria»
}

// ---------- tarjetas ----------
const foto = (a, pronto) => `<div class="foto${a.cover_kind === 'logo' ? ' logo' : ''}">${
  a.cover_path ? `<img src="../${esc(a.cover_path)}" alt="" width="480" height="360" decoding="async"${pronto ? '' : ' loading="lazy"'}>` : ''}</div>`;
const corazon = a => `<button class="corazon" type="button" data-guardar="${a.slug}" aria-pressed="${guardados.has(a.slug)}" aria-label="Guardar ${esc(a.nombre)}">${ico('corazon-lleno')}</button>`;
const tarjeta = (a, pronto, conTipo) => {
  const sub = [conTipo && a.c.t, a.dist].filter(Boolean).map(esc).join(' · ');
  return `<article class="card" data-slug="${a.slug}">${foto(a, pronto)}${corazon(a)}<h3><a href="#actor/${a.slug}">${esc(a.nombre)}</a></h3>${
    sub && `<p>${sub}</p>`}<p class="desc">${esc(a.descripcion_corta)}</p></article>`;
};

// ---------- pintar ----------
function pintar() {
  const inicio = esInicio(estado), clave = aUrl(estado);
  if (pintado === null) { // solo al abrir: los iconos se mueven uno tras otro
    $('tabs').classList.add('entrada');
    setTimeout(() => $('tabs').classList.remove('entrada'), 2200); // y quedan libres para animarse con el cursor
  }
  if (clave !== pintado) visibles = PASO;
  pintado = clave;

  $('tabs').innerHTML = [{ s: '', t: 'Todo', e: 'explorar' }, ...GRUPOS].map(g =>
    `<a class="tab" href="${g.s ? `?para=${g.s}` : './'}" data-ir="${ir({ ...VACIO, grupo: g.s })}" aria-current="${!estado.guardados && g.s === estado.grupo}">${i3d(g.e)}${g.t}</a>`).join('');
  const activa = $('tabs').querySelector('[aria-current=true]');
  if (activa) $('tabs').scrollLeft = activa.offsetLeft - $('tabs').offsetLeft - ($('tabs').clientWidth - activa.offsetWidth) / 2;

  const tipo = estado.cat ? cat(estado.cat).t : GRUPOS.find(g => g.s === estado.grupo)?.t;
  $('q').value = estado.q;
  $('v-tipo').textContent = tipo ?? 'Cualquiera';
  $('v-tipo').classList.toggle('puesto', !!tipo);
  $('v-dist').textContent = estado.dist || 'Toda Arequipa';
  $('v-dist').classList.toggle('puesto', !!estado.dist);
  const resumen = estado.q || tipo || estado.dist;
  $('m-titulo').textContent = resumen || 'Empieza la búsqueda';
  $('m-sub').hidden = !resumen;
  $('m-sub').textContent = [estado.q || !tipo ? tipo ?? 'Cualquier tipo' : '', resumen === estado.dist ? '' : estado.dist || 'Toda Arequipa'].filter(Boolean).join(' · ');
  document.querySelector('[data-nav=explora]').setAttribute('aria-current', !estado.guardados);
  document.querySelector('[data-nav=guardados]').setAttribute('aria-current', estado.guardados);

  $('inicio').hidden = !inicio;
  $('resultados').hidden = inicio;
  if (inicio) pintarInicio(); else pintarResultados();
  document.title = `${inicio ? 'Ecosistema de innovación de Arequipa' : $('r-titulo').textContent} — Builders AQP`;
}

function pintarInicio() {
  document.body.classList.remove('ver-mapa');
  boton('mapa', 'Mapa');
  if (!$('filas').children.length) {
    $('filas').innerHTML = FILAS.map(([t, o], i) => {
      const destino = { ...VACIO, ...o };
      return `<section class="bloque" aria-labelledby="fila-${i}"><div class="wrap"><div class="b-head"><h2 id="fila-${i}"><a href="${esc(aUrl(destino))}" data-ir="${ir(destino)}">${t}${ico('der')}</a></h2>
        <div class="flechas"><button type="button" data-fila="-1" aria-label="Anteriores: ${t}">${ico('izq')}</button><button type="button" data-fila="1" aria-label="Siguientes: ${t}">${ico('der')}</button></div></div>
        <div class="fila">${filtrar(destino).map((a, j) => tarjeta(a, i < 2 && j < 6, !o.cat)).join('')}</div></div></section>`;
    }).join('');
    document.querySelectorAll('#filas .fila').forEach(f => f.addEventListener('scroll', () => flechas(f), { passive: true }));
  }
  document.querySelectorAll('#filas .fila').forEach(flechas);
}
function flechas(f) {
  if (!f.clientWidth) return;
  const [a, b] = f.parentElement.querySelectorAll('[data-fila]');
  a.disabled = f.scrollLeft < 8;
  b.disabled = f.scrollLeft + f.clientWidth > f.scrollWidth - 8;
  f.parentElement.querySelector('.flechas').hidden = a.disabled && b.disabled;
}
function boton(icono, texto) {
  $('flota').hidden = !icono;
  if (icono) $('flota').innerHTML = `${texto}${ico(icono)}`;
}

function pintarResultados() {
  const e = estado, res = filtrar(e), conPos = res.filter(a => a.pos), grupo = GRUPOS.find(g => g.s === e.grupo);
  $('r-titulo').textContent = (e.guardados ? `Tus guardados (${res.length})` : `${e.cat ? `${cat(e.cat).t}: ` : grupo ? `${grupo.t}: ` : ''}${actoresN(res.length)}`)
    + (e.q ? ` para «${e.q}»` : '') + (e.dist ? ` en ${e.dist}` : '');
  const sinDist = e.dist ? filtrar({ ...e, dist: '' }).filter(a => !a.dist).length : 0;
  $('r-nota').textContent = sinDist ? `${sinDist} más no ${sinDist === 1 ? 'tiene' : 'tienen'} distrito en los datos y no ${sinDist === 1 ? 'aparece' : 'aparecen'} aquí.`
    : conPos.length && conPos.length < res.length ? `${conPos.length} de ${res.length} con ubicación en el mapa.` : '';

  // Chips: filtros puestos (se quitan con un toque) y, dentro de una pestaña, sus categorías.
  const quitar = (t, o) => `<button class="chip" type="button" data-ir="${ir(o)}" aria-label="Quitar filtro: ${esc(t)}">${esc(t)}${ico('x')}</button>`;
  const puestos = [e.q && quitar(`«${e.q}»`, { q: '' }), e.dist && quitar(e.dist, { dist: '' })].filter(Boolean);
  const sub = grupo?.cats.length > 1 ? grupo.cats.map(id =>
    `<button class="chip" type="button" aria-pressed="${e.cat === id}" data-ir="${ir({ cat: e.cat === id ? '' : id })}">${i3d(cat(id).e)}${cat(id).t}<small>${filtrar({ ...e, cat: id }).length}</small></button>`) : [];
  $('chips').innerHTML = [...puestos, ...sub, puestos.length ? `<button class="chip limpia" type="button" data-ir="${ir(VACIO)}">Quitar todo</button>` : ''].join('');

  $('grid').className = res.length ? 'grid' : '';
  $('grid').innerHTML = res.length ? res.slice(0, visibles).map((a, i) => tarjeta(a, i < 6, !e.cat)).join('') : vacio();
  $('mas').hidden = res.length <= visibles;
  $('mas').textContent = `Mostrar ${Math.min(PASO, res.length - visibles)} más`;

  $('resultados').classList.toggle('sin-mapa', !conPos.length);
  const enMapa = !ancho.matches && e.mapa && conPos.length > 0;
  document.body.classList.toggle('ver-mapa', enMapa);
  if (ancho.matches || !conPos.length) boton(); else if (enMapa) boton('lista', 'Lista'); else boton('mapa', 'Mapa');
  if (conPos.length && (ancho.matches || enMapa)) pintarMapa(conPos);
}
function vacio() {
  const e = estado, inicio = t => `<button class="btn btn-main" type="button" data-ir="${ir(VACIO)}">${t}</button>`;
  const [t, p, b] = e.guardados ? ['Aún no guardas nada', 'Toca el corazón de una ficha para tenerla a mano aquí. Se guarda solo en este navegador.', inicio('Explorar el directorio')]
    : e.q || e.dist ? ['No hay coincidencias', 'Prueba con otra palabra o quita algún filtro.', inicio('Quitar los filtros')]
    : ['Todavía no hay nadie aquí', '¿Conoces a alguien activo en Arequipa? Proponlo con su fuente pública.', `<a class="btn btn-main" href="${ISSUE}">Proponer un actor</a>`];
  return `<div class="vacio"><h2>${t}</h2><p>${p}</p>${b}</div>`;
}

// ---------- mapa (Leaflet solo se descarga al necesitarlo) ----------
let mapa, capa, leaflet, pines = new Map(), turno = 0;
function cargarLeaflet() {
  return leaflet ??= new Promise((ok, mal) => {
    const base = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet';
    const css = Object.assign(document.createElement('link'), {
      rel: 'stylesheet', href: `${base}.css`, crossOrigin: '', integrity: 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=' });
    const js = Object.assign(document.createElement('script'), {
      src: `${base}.js`, crossOrigin: '', integrity: 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=',
      onload: ok, onerror: () => { leaflet = null; mal(new Error('Leaflet no cargó')); } });
    document.head.prepend(css); // antes de styles.css, para que ganen nuestros estilos
    document.head.append(js);
  });
}
async function pintarMapa(lista) {
  const mio = ++turno;
  try { await cargarLeaflet(); } catch { $('mapa').textContent = 'No se pudo cargar el mapa. Revisa tu conexión.'; return; }
  if (mio !== turno || $('resultados').hidden) return;
  const L = window.L;
  if (!mapa) {
    $('mapa').textContent = '';
    mapa = L.map('mapa', { zoomControl: false }).fitBounds(CIUDAD);
    L.control.zoom({ position: 'topright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(mapa);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(mapa);
    capa = L.layerGroup().addTo(mapa);
  }
  mapa.invalidateSize();
  capa.clearLayers();
  pines = new Map();
  const lugares = {}; // varios actores comparten campus: un pin por lugar
  for (const a of lista) (lugares[a.pos.map(x => x.toFixed(4))] ??= []).push(a);
  for (const g of Object.values(lugares)) {
    const nombres = g.map(a => a.nombre).join(', '), iconos = [...new Set(g.map(a => a.c.e))];
    const m = L.marker(g[0].pos, { title: nombres, alt: nombres, riseOnHover: true, icon: L.divIcon({ className: '', iconSize: [0, 0],
      html: `<div class="pin">${i3d(iconos.length === 1 ? iconos[0] : 'lugar')}${g.length > 1 ? g.length : ''}</div>` }) })
      .bindPopup(g.map(a => `<a class="mini" href="#actor/${a.slug}"><img src="../${esc(a.cover_path)}" alt=""><span><b>${esc(a.nombre)}</b><small>${esc(a.c.t)}</small></span></a>`).join(''),
        { offset: [0, -10], maxWidth: 264, minWidth: 264 }).addTo(capa);
    g.forEach(a => pines.set(a.slug, m));
  }
  // Encuadre: los resultados de la ciudad; si todos están fuera, todos ellos.
  const ciudad = L.latLngBounds(CIUDAD).pad(.35), cerca = lista.filter(a => ciudad.contains(a.pos));
  mapa.fitBounds((cerca.length ? cerca : lista).map(a => a.pos), { maxZoom: 15, padding: [48, 48], animate: false });
}
for (const [ev, on] of [['mouseover', true], ['mouseout', false], ['focusin', true], ['focusout', false]]) {
  $('grid').addEventListener(ev, e => { // la ficha bajo el cursor resalta su pin
    const m = pines.get(e.target.closest('.card')?.dataset.slug), el = m?.getElement();
    if (!el) return;
    el.querySelector('.pin').classList.toggle('on', on);
    m.setZIndexOffset(on ? 1000 : 0);
  });
}

// ---------- buscador de escritorio ----------
let abierto = null;
function abrirPop(cual) {
  abierto = cual;
  $('buscador').classList.add('abierta');
  for (const [k, el] of [['q', $('q')], ['tipo', $('b-tipo')], ['dist', $('b-dist')]]) {
    el.setAttribute('aria-expanded', k === cual);
    el.closest('.seg').classList.toggle('activa', k === cual);
  }
  if (cual === 'q') $('pop').setAttribute('role', 'listbox'); else $('pop').removeAttribute('role');
  $('q').removeAttribute('aria-activedescendant');
  $('pop').innerHTML = cual === 'q' ? sugerencias($('q').value) : cual === 'tipo' ? tipos(estado) : distritos(estado);
  $('pop').hidden = false;
  if (cual !== 'q') ($('pop').querySelector('[aria-pressed=true]') ?? $('pop').querySelector('button')).focus();
}
function cerrarPop() {
  if (!abierto) return;
  abierto = null;
  $('pop').hidden = true;
  $('buscador').classList.remove('abierta');
  $('q').removeAttribute('aria-activedescendant');
  document.querySelectorAll('.seg').forEach(s => s.classList.remove('activa'));
  [$('q'), $('b-tipo'), $('b-dist')].forEach(x => x.setAttribute('aria-expanded', false));
}
const opcion = (i, o, icono, t, s) => `<button class="op" id="op-${i}" type="button" role="option" aria-selected="false" tabindex="-1" data-ir="${ir(o)}"><span class="ico">${icono}</span><span><b>${esc(t)}</b><small>${esc(s)}</small></span></button>`;
function sugerencias(texto) {
  const t = plano(texto).trim();
  if (!t) return `<p class="pop-t">¿Qué necesitas?</p>${ATAJOS.map(([e, a, b, o], i) => opcion(i, { ...VACIO, ...o }, i3d(e), a, b)).join('')}`;
  const cats = CATS.filter(c => plano(c.t).includes(t)).slice(0, 2);
  const rango = a => a.plano.startsWith(t) ? 0 : a.plano.includes(t) ? 1 : 2;
  const lista = filtrar({ ...VACIO, q: t }).sort((a, b) => rango(a) - rango(b)).slice(0, 6 - cats.length);
  let i = 0;
  const html = cats.map(c => opcion(i++, { ...VACIO, cat: c.id }, i3d(c.e), c.t, actoresN(filtrar({ ...VACIO, cat: c.id }).length))).join('')
    + lista.map(a => opcion(i++, { actor: a.slug }, `<img src="../${esc(a.cover_path)}" alt="">`, a.nombre, [a.c.t, a.dist].filter(Boolean).join(' · '))).join('');
  return html || `<p class="pop-t">Nada coincide con «${esc(texto)}». Prueba con otra palabra.</p>`;
}
const bTipo = (o, icono, t, n, on) => `<button class="tipo" type="button" aria-pressed="${on}" data-ir="${ir(o)}">${icono ? i3d(icono) : ''}<span>${t}</span><small>${n}</small></button>`;
const tipos = e => {
  const n = c => filtrar({ ...e, guardados: false, grupo: '', cat: c }).length;
  return `<div class="tipos">${bTipo({ cat: '', grupo: '', guardados: false }, 'explorar', 'Cualquiera', n(''), !e.cat && !e.grupo)}${
    CATS.map(c => bTipo({ cat: c.id, guardados: false }, c.e, c.t, n(c.id), e.cat === c.id)).join('')}</div>`;
};
const distritos = e => `<div class="tipos">${['', ...NOMBRES_DIST].map(d => bTipo({ dist: d }, '', d || 'Toda Arequipa', filtrar({ ...e, dist: d }).length, e.dist === d)).join('')}</div>`;

$('q').addEventListener('focus', () => abrirPop('q'));
$('q').addEventListener('click', () => { if (abierto !== 'q') abrirPop('q'); });
$('q').addEventListener('input', () => abrirPop('q'));
$('b-tipo').addEventListener('click', () => abierto === 'tipo' ? cerrarPop() : abrirPop('tipo'));
$('b-dist').addEventListener('click', () => abierto === 'dist' ? cerrarPop() : abrirPop('dist'));
$('q').addEventListener('keydown', e => {
  const ops = [...$('pop').querySelectorAll('.op')], i = ops.findIndex(o => o.classList.contains('on'));
  if (e.key === 'Enter' && abierto && i >= 0) { e.preventDefault(); ops[i].click(); return; }
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  if (!abierto) return abrirPop('q');
  if (!ops.length) return;
  const n = e.key === 'ArrowDown' ? (i + 1) % ops.length : (i <= 0 ? ops.length : i) - 1;
  ops.forEach((o, k) => { o.classList.toggle('on', k === n); o.setAttribute('aria-selected', k === n); });
  $('q').setAttribute('aria-activedescendant', ops[n].id);
  ops[n].scrollIntoView({ block: 'nearest' });
});
$('buscador').addEventListener('submit', e => { e.preventDefault(); const q = $('q').value.trim(); $('q').blur(); navegar({ q, guardados: false }); });
document.addEventListener('pointerdown', e => { if (abierto && !e.target.closest('#buscador')) { $('q').value = estado.q; cerrarPop(); } });
document.addEventListener('focusin', e => { if (abierto && !e.target.closest('#buscador')) cerrarPop(); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !abierto) return;
  const volver = { tipo: 'b-tipo', dist: 'b-dist' }[abierto];
  cerrarPop();
  if (volver) $(volver).focus();
});

// ---------- buscador móvil ----------
let borrador;
$('abrir-buscar').addEventListener('click', () => { borrador = { ...estado, guardados: false, mapa: false }; pintarBuscarM(); $('buscar-m').showModal(); });
function pintarBuscarM() {
  const chip = (o, t, on) => `<button class="chip" type="button" aria-pressed="${on}" data-borrador="${ir(o)}">${t}</button>`;
  $('buscar-m').innerHTML = `<div class="bm-head"><h2>Buscar</h2><button class="round" type="button" data-cerrar aria-label="Cerrar búsqueda">${ico('x')}</button></div>
    <div class="bm-cuerpo">
      <div class="bm-caja"><h3><label for="qm">¿Qué buscas?</label></h3><input id="qm" type="search" placeholder="Nombre, tema o actividad" autocomplete="off" enterkeyhint="search" value="${esc(borrador.q)}"></div>
      <div class="bm-caja"><h3>Tipo</h3><div class="chips">${chip({ cat: '', grupo: '' }, `${i3d('explorar')}Cualquiera`, !borrador.cat && !borrador.grupo)}${CATS.map(c => chip({ cat: c.id }, `${i3d(c.e)}${c.t}`, borrador.cat === c.id)).join('')}</div></div>
      <div class="bm-caja"><h3>Distrito</h3><div class="chips">${['', ...NOMBRES_DIST].map(d => chip({ dist: d }, d || 'Toda Arequipa', borrador.dist === d)).join('')}</div></div>
    </div>
    <div class="bm-pie"><button class="txt" type="button" data-limpiar>Quitar todo</button><button class="btn btn-main" type="button" id="bm-ver"></button></div>`;
  contarM();
}
const contarM = () => { const n = filtrar(borrador).length; $('bm-ver').textContent = n ? `Mostrar ${actoresN(n)}` : 'Sin coincidencias'; };
const aplicarM = () => { $('buscar-m').close(); navegar({ ...borrador, q: borrador.q.trim() }); };
$('buscar-m').addEventListener('input', e => { borrador.q = e.target.value; contarM(); });
$('buscar-m').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'qm') { e.preventDefault(); aplicarM(); } });
$('buscar-m').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.cerrar !== undefined) return $('buscar-m').close();
  if (b.id === 'bm-ver') return aplicarM();
  if (b.dataset.limpiar !== undefined) { borrador = { ...VACIO }; return pintarBuscarM(); }
  const o = JSON.parse(b.dataset.borrador);
  Object.assign(borrador, o, o.cat ? { grupo: GRUPOS.find(g => g.cats.includes(o.cat)).s } : {});
  b.parentElement.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
  contarM();
});

// ---------- ficha ----------
function abrirFicha() {
  const a = actores.find(x => `#actor/${x.slug}` === location.hash), d = $('ficha');
  if (!a) { if (d.open) d.close(); return; }
  const web = url(a.web), fuente = url(a.fuente_url);
  const act = (a.actividad_reciente ?? '').replace(/^s[ií]\s*[:–-]\s*/i, '').replace(/^./, c => c.toUpperCase());
  const datos = [['pin', 'Dirección', a.direccion || a.dist], ['act', 'Actividad reciente', /^(s[ií]|no)?$/i.test(act) ? '' : act],
    ['ok', 'Dato verificado', fecha(a.fecha_verificacion)]].filter(x => x[2]);
  const serie = actores.filter(x => x.categoria === a.categoria), i = serie.indexOf(a);
  const parecidos = [...serie.slice(i + 1), ...serie.slice(0, i)].slice(0, 8);
  document.body.append($('aviso')); // que no se pierda al reescribir el diálogo
  d.innerHTML = `<div class="f-barra"><button class="round" type="button" data-cerrar aria-label="Cerrar ficha">${ico('x')}</button><div>
      <button class="txt" type="button" data-compartir>${ico('comp')}Compartir</button>
      <button class="txt" type="button" data-guardar="${a.slug}" aria-pressed="${guardados.has(a.slug)}" aria-label="Guardar ${esc(a.nombre)}">${ico('corazon')}Guardar</button></div></div>
    <div class="f-cuerpo">${foto(a, true)}<h2 id="f-nombre">${esc(a.nombre)}</h2><p class="f-meta">${i3d(a.c.e)}${esc([a.c.t, a.dist].filter(Boolean).join(' · '))}</p>
      <p class="f-lead">${esc(a.descripcion_corta)}</p>
      <ul class="f-datos">${datos.map(([n, k, v]) => `<li>${ico(n)}<div><b>${k}</b><span>${esc(v)}</span></div></li>`).join('')}</ul>
      <div class="f-acts">${web ? `<a class="btn btn-main" href="${esc(web)}" target="_blank" rel="noopener">Visitar web</a>` : ''}
        ${a.pos ? `<a class="btn btn-line" href="https://www.google.com/maps/dir/?api=1&destination=${a.pos.join()}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}
        ${fuente && fuente !== web ? `<a class="btn btn-line" href="${esc(fuente)}" target="_blank" rel="noopener">Ver fuente</a>` : ''}</div>
      ${parecidos.length ? `<div class="f-mas"><h3>Más en ${esc(a.c.t.toLowerCase())}</h3><div class="fila">${parecidos.map(x => tarjeta(x)).join('')}</div></div>` : ''}</div>`;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
$('ficha').addEventListener('click', async e => {
  if (e.target === e.currentTarget || e.target.closest('[data-cerrar]')) return $('ficha').close();
  if (!e.target.closest('[data-compartir]')) return;
  try {
    if (navigator.share && !ancho.matches) await navigator.share({ title: $('f-nombre').textContent, url: location.href });
    else { await navigator.clipboard.writeText(location.href); avisar('Enlace copiado'); }
  } catch (err) { if (err.name !== 'AbortError') avisar('No se pudo copiar el enlace'); }
});
$('ficha').addEventListener('close', () => {
  document.body.append($('aviso'));
  if (location.hash.startsWith('#actor/')) history.replaceState(null, '', location.pathname + location.search);
});

// ---------- eventos generales ----------
document.addEventListener('click', e => {
  const g = e.target.closest('[data-guardar]');
  if (g) {
    const s = g.dataset.guardar, on = !guardados.has(s);
    if (on) guardados.add(s); else guardados.delete(s);
    try { localStorage.setItem('guardados', JSON.stringify([...guardados])); } catch {}
    document.querySelectorAll(`[data-guardar="${s}"]`).forEach(b => b.setAttribute('aria-pressed', on));
    avisar(on ? 'Guardado' : 'Quitado de guardados');
    if (estado.guardados) pintarResultados();
    return;
  }
  const f = e.target.closest('[data-fila]');
  if (f) {
    const fila = f.closest('.wrap').querySelector('.fila');
    fila.scrollBy({ left: f.dataset.fila * fila.clientWidth, behavior: 'smooth' });
    return;
  }
  const b = e.target.closest('[data-ir]');
  if (!b || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const o = JSON.parse(b.dataset.ir);
  if (o.actor) { $('q').value = estado.q; cerrarPop(); location.hash = `actor/${o.actor}`; return; }
  const deCero = b.matches('.brand, .abajo button, .round');
  navegar(deCero ? { ...VACIO, ...o } : { mapa: false, ...o });
});
$('flota').addEventListener('click', () => navegar({ mapa: !estado.mapa }));
$('mas').addEventListener('click', () => {
  const desde = visibles, y = scrollY;
  visibles += PASO;
  pintarResultados();
  scrollTo(0, y);
  $('grid').querySelectorAll('h3 a')[desde]?.focus({ preventScroll: true });
});
addEventListener('popstate', () => {
  const e = leerUrl();
  if (aUrl(e) !== pintado) { estado = e; cerrarPop(); pintar(); }
});
addEventListener('hashchange', abrirFicha);
ancho.addEventListener('change', pintar);
addEventListener('resize', () => document.querySelectorAll('#filas .fila').forEach(flechas));

const raiz = document.documentElement;
const rotular = () => $('tema').setAttribute('aria-label', `Cambiar a modo ${raiz.dataset.theme === 'dark' ? 'claro' : 'oscuro'}`);
$('tema').addEventListener('click', () => {
  raiz.dataset.theme = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('tema', raiz.dataset.theme); } catch {}
  rotular();
});
rotular();

// ---------- inicio ----------
try {
  const r = await fetch('../data/ecosistema_arequipa.json');
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const orden = { foto: 0, preview: 1, logo: 2 };
  actores = (await r.json()).map(a => {
    const c = cat(a.categoria) ?? { id: a.categoria, t: a.categoria, e: 'lugar' };
    return { ...a, c, dist: DISTRITOS.find(d => d[0].test(a.distrito ?? ''))?.[1] ?? '', slug: slug(a.nombre), plano: plano(a.nombre),
      pos: a.lat && a.lng ? [+a.lat, +a.lng] : null,
      texto: plano([a.nombre, a.descripcion_corta, a.distrito, a.direccion, c.t, a.nombre.replace(/\s/g, '')].join(' ')).replace(/[^a-z0-9]+/g, ' ').replace(/^/, ' ') };
  }).sort((a, b) => orden[a.cover_kind] - orden[b.cover_kind] || a.nombre.localeCompare(b.nombre, 'es'));
  $('resumen').textContent = `${actores.length} startups, incubadoras, comunidades, espacios y más, cada uno con su fuente pública.`;
  estado = leerUrl();
  pintar();
  abrirFicha();
} catch (e) {
  console.error(e);
  $('inicio').hidden = false;
  $('filas').innerHTML = '<div class="vacio"><h2>No se pudieron cargar los datos</h2><p>Abre la web desde un servidor local en la raíz del repo, no como archivo suelto.</p></div>';
}
