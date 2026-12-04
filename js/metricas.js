/*
 * Métricas de aprendizaje de Rafa.
 *
 * Solo se registra lo que pasa en los ejercicios: qué juego, qué se pidió, qué respondió,
 * si acertó, cuánto tardó y si usó ayuda. Nada de nombres, ubicación ni identificadores
 * de aparato.
 *
 * Los datos se guardan en el navegador. Si en "Para papá y mamá" se configura la hoja de
 * Google y se marca "Este es el aparato de Rafa", también se envían a esa hoja.
 */
const Metricas = (() => {
  const CLAVE_EVENTOS = 'rafa:metricas';
  const MAX_LOCAL = 4000;

  // Tema de cada juego (para medir preferencias).
  const TEMAS = {
    contar: 'números', encuentra: 'números', 'numeros-grandes': 'números', bloques: 'números', 'arma-numero': 'números',
    sumar: 'sumas y restas', restar: 'sumas y restas', 'suma-tres': 'sumas y restas', restas: 'sumas y restas',
    'letras-toca': 'letras', 'letras-empieza': 'letras', 'silabas-escucha': 'letras', 'silabas-arma': 'letras', 'arma-palabra': 'letras',
    'escribe-letras': 'escritura', 'escribe-numeros': 'escritura', 'escribe-palabras': 'escritura',
    'colores-toca': 'colores', 'colores-cual': 'colores',
    'formas-toca': 'formas', 'formas-igual': 'formas',
  };
  // Juegos que cuentan para la meta diaria y las figuritas.
  const DE_LETRAS = new Set(['letras-toca', 'letras-empieza', 'silabas-escucha', 'silabas-arma', 'arma-palabra', 'escribe-letras', 'escribe-palabras']);

  const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE_EVENTOS)) || []; } catch { return []; } };
  const guardar = ev => { try { localStorage.setItem(CLAVE_EVENTOS, JSON.stringify(ev.slice(-MAX_LOCAL))); } catch {} };
  const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  // "Modo prueba": en este aparato no se registra nada (para que papá o mamá prueben sin mezclar datos).
  const enPrueba = () => Rafa.store.get('modo-prueba', false);

  function registrar(evento) {
    if (enPrueba()) return null;
    const ev = leer();
    evento.id = nuevoId();
    evento.t = Date.now();
    evento.tema = TEMAS[evento.juego] || 'otros';
    evento.enviado = false;
    ev.push(evento);
    guardar(ev);
    enviarPronto();
    return evento;
  }

  /** Un ejercicio terminado (acertado al fin, o abandonado). */
  function ejercicio(d) {
    return registrar({
      tipo: 'ejercicio',
      juego: d.juego, nivel: d.nivel || null,
      ejercicio: String(d.ejercicio),
      habilidades: d.habilidades || [],
      acierto: d.resuelto !== false && d.intentos === 1,  // a la primera (y terminado)
      resuelto: d.resuelto !== false,
      intentos: d.intentos,
      ms: Math.min(d.ms, 5 * 60 * 1000),  // tope por si dejó el teléfono
      ayuda: !!d.ayuda,
      errores: (d.errores || []).slice(0, 6),
    });
  }
  /** Una partida (5 rondas) terminada o dejada a medias. */
  function partida(d) {
    return registrar({
      tipo: 'partida',
      juego: d.juego, nivel: d.nivel || null,
      rondas: d.rondas, errores: d.errores, completa: d.completa,
      subio: !!d.subio, bajo: !!d.bajo,
      ms: d.ms,                           // tiempo activo (suma de ejercicios)
    });
  }

  // ---------- Partida en curso ----------
  // Si la app se cierra sin avisar (pasa en celulares), la partida a medias queda guardada
  // y se registra como incompleta la próxima vez que se abra el sitio.
  function enCurso(d) { if (!enPrueba()) Rafa.store.set('partida-en-curso', { ...d, t: Date.now() }); }
  function terminarEnCurso() { try { localStorage.removeItem('rafa:partida-en-curso'); } catch {} }
  function recuperarEnCurso() {
    const d = Rafa.store.get('partida-en-curso', null);
    if (!d) return;
    terminarEnCurso();
    partida({ juego: d.juego, nivel: d.nivel, rondas: d.rondas, errores: d.errores, completa: false, ms: d.ms });
  }

  // ---------- Envío a la hoja de Google ----------
  const config = () => ({
    url: Rafa.store.get('hoja-url', ''),
    clave: Rafa.store.get('hoja-clave', ''),
    activo: Rafa.store.get('hoja-activo', false),
  });
  let enviando = false, temporizador = null;
  function enviarPronto() { clearTimeout(temporizador); temporizador = setTimeout(enviar, 1500); }

  async function enviar() {
    const c = config();
    if (!c.activo || !c.url || enviando || (navigator.onLine === false)) return { ok: false, motivo: 'inactivo' };
    const ev = leer();
    const pendientes = ev.filter(e => !e.enviado).slice(0, 200);
    if (!pendientes.length) return { ok: true, enviados: 0 };
    enviando = true;
    try {
      const r = await fetch(c.url, {
        method: 'POST',
        // text/plain evita la verificación previa (CORS) que Apps Script no maneja
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ clave: c.clave, eventos: pendientes.map(({ enviado, ...e }) => e) }),
      });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || 'rechazado');
      const ids = new Set(pendientes.map(e => e.id));
      const actual = leer();
      actual.forEach(e => { if (ids.has(e.id)) e.enviado = true; });
      guardar(actual);
      Rafa.store.set('hoja-ultimo', { t: Date.now(), ok: true, n: pendientes.length });
      if (pendientes.length === 200) enviarPronto();
      return { ok: true, enviados: pendientes.length };
    } catch (err) {
      Rafa.store.set('hoja-ultimo', { t: Date.now(), ok: false, error: String(err.message || err) });
      return { ok: false, motivo: String(err.message || err) };
    } finally {
      enviando = false;
    }
  }
  window.addEventListener('online', enviarPronto);
  if (document.readyState !== 'loading') setTimeout(enviar, 3000);
  else document.addEventListener('DOMContentLoaded', () => setTimeout(enviar, 3000));

  // ---------- Meta diaria y figuritas ----------
  const hoy = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  /** Minutos activos de juegos de letras hoy. */
  function minutosLetrasHoy() {
    const h = hoy();
    const ms = leer().filter(e => e.tipo === 'ejercicio' && DE_LETRAS.has(e.juego) && hoy(e.t) === h).reduce((s, e) => s + e.ms, 0);
    return ms / 60000;
  }
  const meta = () => Rafa.store.get('meta-letras', 10);

  // Figuritas: se gana una por cada partida completa de un juego de letras.
  const FIGURITAS = ['🦁', '🐯', '🐼', '🦊', '🐨', '🐸', '🐵', '🦄', '🐙', '🦒', '🐘', '🦓', '🐬', '🦉', '🐢', '🦋',
    '🐝', '🐞', '🦜', '🦩', '🐳', '🦈', '🦕', '🦖', '🐲', '🦔', '🦦', '🦥', '🐿️', '🦚'];
  const figuritas = () => Rafa.store.get('figuritas', 0);
  function ganarFigurita() {
    if (enPrueba()) return null;
    const n = figuritas();
    if (n >= FIGURITAS.length) return null;
    Rafa.store.set('figuritas', n + 1);
    return FIGURITAS[n];
  }

  /** Borra las métricas guardadas en este aparato (no toca la hoja de Google). */
  function borrarLocales() { try { localStorage.removeItem(CLAVE_EVENTOS); } catch {} }

  // Al final, cuando todo lo de arriba ya está definido.
  try { recuperarEnCurso(); } catch {}

  return { enCurso, terminarEnCurso, enPrueba, borrarLocales, leer, ejercicio, partida, enviar, config, TEMAS, DE_LETRAS, minutosLetrasHoy, meta, FIGURITAS, figuritas, ganarFigurita, hoy };
})();
