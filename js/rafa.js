/* Rafa aprende — utilidades compartidas: voz, sonidos, confeti y motor de juegos. */
const Rafa = (() => {
  // ---------- Preferencias (guardadas en el navegador) ----------
  const store = {
    get(k, d) {
      try { const v = localStorage.getItem('rafa:' + k); return v === null ? d : JSON.parse(v); }
      catch { return d; }
    },
    set(k, v) { try { localStorage.setItem('rafa:' + k, JSON.stringify(v)); } catch {} },
  };

  // ---------- Protección contra toques accidentales ----------
  // Evita el zoom con dos dedos y el menú de "mantener presionado". En la página de
  // progreso (para papá y mamá) se deja todo normal.
  const esParaPadres = () => document.body && document.body.classList.contains('progreso');
  document.addEventListener('touchmove', e => { if (e.touches.length > 1 && !esParaPadres()) e.preventDefault(); }, { passive: false });
  ['gesturestart', 'gesturechange'].forEach(t => document.addEventListener(t, e => { if (!esParaPadres()) e.preventDefault(); }, { passive: false }));
  document.addEventListener('contextmenu', e => { if (!esParaPadres() && !e.target.closest('input')) e.preventDefault(); });
  // El doble toque para zoom ya lo evita `touch-action: manipulation` en el CSS.

  // ---------- App instalable y sin conexión ----------
  const scriptActual = document.currentScript && document.currentScript.src;
  if ('serviceWorker' in navigator && scriptActual && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register(new URL('../sw.js', scriptActual)).catch(() => {}));
  }
  const comoApp = () => matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;

  // ---------- Números en palabras ----------
  const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez',
    'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'];

  // ---------- Voz ----------
  let voz = null;
  function elegirVoz() {
    const vs = speechSynthesis.getVoices();
    voz = vs.find(v => /^es[-_](MX|US|419|AR|CO|BO)/i.test(v.lang))
      || vs.find(v => /^es/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) {
    elegirVoz();
    speechSynthesis.onvoiceschanged = elegirVoz;
  }
  function decir(texto) {
    return new Promise(res => {
      if (!('speechSynthesis' in window) || !store.get('voz', true)) return res();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = voz ? voz.lang : 'es-ES';
      if (voz) u.voice = voz;
      u.rate = 0.9;
      u.pitch = 1.15;
      let hecho = false;
      const fin = () => { if (!hecho) { hecho = true; res(); } };
      u.onend = u.onerror = fin;
      setTimeout(fin, 1500 + texto.length * 90);
      speechSynthesis.speak(u);
    });
  }

  // ---------- Sonidos (sin archivos, generados al vuelo) ----------
  let ctx = null;
  function activarAudio() {
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
    } catch {}
  }
  function tono(freq, inicio, dur, tipo = 'sine', vol = 0.25) {
    if (!ctx) return;
    const t = ctx.currentTime + inicio;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  const SONIDOS = {
    toque: () => tono(660 + Math.random() * 200, 0, 0.12, 'triangle', 0.2),
    bien: () => [523, 659, 784].forEach((f, i) => tono(f, i * 0.09, 0.25, 'triangle')),
    mal: () => { tono(220, 0, 0.18, 'sine', 0.2); tono(180, 0.15, 0.25, 'sine', 0.2); },
    fiesta: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tono(f, i * 0.12, 0.3, 'square', 0.12)),
  };
  function sonido(n) { activarAudio(); SONIDOS[n] && SONIDOS[n](); }

  // ---------- Confeti ----------
  function confeti(cant = 40) {
    const piezas = ['🎉', '⭐', '🎈', '✨', '🌟', '🎊'];
    for (let i = 0; i < cant; i++) {
      const s = document.createElement('span');
      s.className = 'confeti';
      s.textContent = piezas[i % piezas.length];
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDelay = Math.random() * 0.8 + 's';
      s.style.animationDuration = 2 + Math.random() * 1.5 + 's';
      s.style.fontSize = 20 + Math.random() * 24 + 'px';
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 4500);
    }
  }

  // ---------- Ayudantes ----------
  const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const uno = arr => arr[Math.floor(Math.random() * arr.length)];
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  function el(tag, clase, texto) {
    const e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto !== undefined) e.textContent = texto;
    return e;
  }
  /** Respuesta correcta + distractores cercanos, de menor a mayor. */
  function opciones(correcta, min, max, k = 3) {
    const s = new Set([correcta]);
    for (let t = 0; s.size < k && t < 100; t++) {
      const d = correcta + azar(-3, 3);
      if (d >= min && d <= max) s.add(d);
    }
    for (let i = min; s.size < k && i <= max; i++) s.add(i);
    return [...s].sort((a, b) => a - b);
  }
  const OBJETOS = ['🍎', '🐶', '⭐', '🚗', '🐟', '🍓', '🦆', '🎈', '🐱', '🍌', '🦖', '⚽', '🐸', '🌸', '🧁', '🐝'];
  const ELOGIOS = ['¡Muy bien!', '¡Excelente!', '¡Bravo!', '¡Genial!', '¡Súper!', '¡Eso es!'];

  /**
   * Dibuja un grupo de objetos que el niño puede tocar para contar en voz alta.
   * `contador` se comparte entre grupos (para contar todo en una suma).
   */
  function grupoContable(cantidad, emoji, contador, clase = '') {
    const g = el('div', 'grupo ' + clase);
    for (let i = 0; i < cantidad; i++) {
      const b = el('button', 'objeto', emoji);
      b.type = 'button';
      b.setAttribute('aria-label', 'objeto');
      b.addEventListener('click', () => {
        if (b.classList.contains('contado') || b.classList.contains('se-fue')) return;
        contador.n++;
        b.classList.add('contado');
        b.dataset.n = contador.n;
        sonido('toque');
        decir(NUM[contador.n] || String(contador.n));
      });
      g.appendChild(b);
    }
    return g;
  }

  // ---------- Niveles y progreso ----------
  // Los niveles iniciales y sus nombres vienen de js/perfil.js (PERFIL.juegos).
  const infoJuego = id => (typeof PERFIL !== 'undefined' && PERFIL.juegos[id]) || null;
  const nivel = {
    get(id) {
      const info = infoJuego(id);
      const n = store.get('nivel:' + id, info ? info.inicial : 1);
      return info ? Math.max(1, Math.min(n, info.niveles.length)) : n;
    },
    set(id, n) { store.set('nivel:' + id, n); },
    reiniciar(id) { try { localStorage.removeItem('rafa:nivel:' + id); localStorage.removeItem('rafa:hist:' + id); } catch {} },
  };
  function registrar(id, datos) {
    const h = store.get('hist:' + id, []);
    h.push(datos);
    store.set('hist:' + id, h.slice(-30));
  }

  // ---------- Teclado numérico (para escribir respuestas) ----------
  function teclado(cont, alEnviar, largo = 4) {
    const caja = el('div', 'pantallita vacia', '·');
    caja.setAttribute('aria-live', 'polite');
    const rejilla = el('div', 'teclas');
    let valor = '';
    const pintar = () => { caja.textContent = valor || '·'; caja.classList.toggle('vacia', !valor); };
    const api = {
      limpiar() { valor = ''; pintar(); },
      sacudir() { caja.classList.remove('sacude'); void caja.offsetWidth; caja.classList.add('sacude'); },
      mostrar(v) { valor = String(v); pintar(); caja.classList.add('bien'); },
    };
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✔'].forEach(t => {
      const b = el('button', 'tecla' + (t === '✔' ? ' ok' : t === '⌫' ? ' borrar' : ''), t);
      b.type = 'button';
      b.setAttribute('aria-label', t === '✔' ? 'Listo' : t === '⌫' ? 'Borrar' : t);
      b.addEventListener('click', () => {
        activarAudio();
        if (t === '⌫') { valor = valor.slice(0, -1); pintar(); return; }
        if (t === '✔') { if (valor) alEnviar(Number(valor), api); else decir('Primero escribe el número.'); return; }
        if (valor.length < largo) { valor = (valor === '0' ? '' : valor) + t; sonido('toque'); }
        pintar();
      });
      rejilla.appendChild(b);
    });
    cont.append(caja, rejilla);
    return api;
  }

  // ---------- Motor de juego ----------
  /**
   * cfg: { titulo, icono, rondas?, id? (juego con niveles, ver perfil.js),
   *        nueva(ronda, max, nivel) -> pregunta }
   * pregunta: { clave, respuesta, instruccion, frase?, render(escena), alAcertar?(escena), pista?(escena),
   *   y UNA forma de responder:
   *     opciones: [valor | {id, dibujar(boton), etiqueta}]
   *     teclado: true (escribe un número; `largo` = cifras máximas)
   *     interaccion(contenedor, { acierto(), error(mensaje?) }) }
   */
  function juego(cfg) {
    const total = cfg.rondas || 5;
    const $ = s => document.querySelector(s);
    const estrellas = $('#estrellas'), escena = $('#escena'), resp = $('#respuestas');
    let ronda = 0, actual = null, bloqueado = false, ultima = null, errores = 0, erroresPregunta = 0;
    // Métricas: tiempo del ejercicio, respuestas equivocadas, tiempo activo de la partida
    const M = typeof Metricas !== 'undefined' ? Metricas : null;
    const idJuego = cfg.id || location.pathname.split('/').pop().replace('.html', '');
    let t0 = 0, equivocadas = [], msPartida = 0, partidaAbierta = false;
    const info = cfg.id ? infoJuego(cfg.id) : null;
    let nv = info ? nivel.get(cfg.id) : 1;

    // Insignia de nivel bajo las estrellas
    let insignia = null;
    if (info) {
      const centro = el('div', 'centro');
      estrellas.replaceWith(centro);
      insignia = el('div', 'insignia');
      centro.append(estrellas, insignia);
    }
    const pintarNivel = () => { if (insignia) insignia.textContent = 'Nivel ' + nv + ' · ' + info.niveles[nv - 1]; };
    pintarNivel();

    $('#repetir').addEventListener('click', () => { activarAudio(); if (actual) decir(actual.instruccion); });

    function pintarEstrellas() {
      estrellas.innerHTML = '';
      for (let i = 0; i < total; i++) estrellas.appendChild(el('span', 'estrella' + (i < ronda ? ' ganada' : ''), '⭐'));
    }

    function siguiente() {
      if (ronda >= total) return fin();
      bloqueado = false;
      erroresPregunta = 0;
      const max = store.get('max', 5);
      let p;
      for (let t = 0; t < 10; t++) { p = cfg.nueva(ronda, max, nv); if (p.clave !== ultima) break; }
      ultima = p.clave;
      actual = p;
      t0 = Date.now();
      equivocadas = [];
      partidaAbierta = true;
      escena.innerHTML = '';
      escena.classList.remove('entra'); void escena.offsetWidth; escena.classList.add('entra');
      p.render(escena);
      resp.innerHTML = '';
      resp.className = '';
      if (p.opciones) {
        // Una opción puede ser un número/texto, o un objeto { id, dibujar(boton), etiqueta }.
        p.opciones.forEach(o => {
          const visual = typeof o === 'object';
          const id = visual ? o.id : o;
          const b = el('button', 'respuesta' + (visual ? ' libre' : ''));
          b.type = 'button';
          if (visual) { o.dibujar(b); if (o.etiqueta) b.setAttribute('aria-label', o.etiqueta); }
          else b.textContent = String(o);
          b.addEventListener('click', () => responder(id === p.respuesta, b, null, null, id));
          resp.appendChild(b);
        });
      } else if (p.teclado) {
        resp.className = 'con-teclado';
        teclado(resp, (v, t) => responder(v === p.respuesta, null, t, null, v), p.largo || 4);
      } else if (p.interaccion) {
        resp.className = 'con-interaccion';
        p.interaccion(resp, { acierto: () => responder(true), error: (msg, valor) => responder(false, null, null, msg, valor) });
      }
      decir(p.instruccion);
    }

    function registrarEjercicio(resuelto) {
      if (!M || !actual) return;
      const ms = Date.now() - t0;
      msPartida += Math.min(ms, 5 * 60 * 1000);
      M.ejercicio({
        juego: idJuego, nivel: info ? nv : null,
        ejercicio: actual.ejercicio || actual.clave,
        habilidades: actual.habilidades,
        intentos: erroresPregunta + (resuelto ? 1 : 0),
        resuelto, ms, ayuda: actual.ayuda, errores: equivocadas,
      });
    }

    async function responder(ok, boton, tec, msg, valor) {
      if (bloqueado) return;
      activarAudio();
      if (ok) {
        bloqueado = true;
        registrarEjercicio(true);
        if (boton) boton.classList.add('correcta');
        if (tec) tec.mostrar(actual.respuesta);
        sonido('bien');
        ronda++;
        pintarEstrellas();
        if (M) M.enCurso({ juego: idJuego, nivel: info ? nv : null, rondas: ronda, errores, ms: msPartida });
        if (actual.alAcertar) actual.alAcertar(escena);
        const r = actual.respuesta;
        await decir(uno(ELOGIOS) + ' ' + (actual.frase || (typeof r === 'number' ? (NUM[r] || String(r)) : '')));
        await esperar(600);
        siguiente();
      } else {
        errores++;
        erroresPregunta++;
        if (valor !== undefined) equivocadas.push(valor);
        if (M) M.enCurso({ juego: idJuego, nivel: info ? nv : null, rondas: ronda, errores, ms: msPartida + (Date.now() - t0) });
        if (boton) { boton.classList.add('incorrecta'); boton.disabled = true; }
        if (tec) { tec.sacudir(); tec.limpiar(); }
        sonido('mal');
        decir(msg || '¡Casi! Intenta otra vez.');
        if (erroresPregunta === 2 && actual.pista) { actual.ayuda = true; actual.pista(escena); }
      }
    }

    function fin() {
      actual = null;
      let cambio = '', bajo = false;
      const nivelJugado = nv;
      if (info) {
        registrar(cfg.id, { fecha: Date.now(), nivel: nv, errores });
        // Sube de nivel si casi no se equivocó; baja (sin anunciarlo) si le costó mucho.
        if (errores <= 1 && nv < info.niveles.length) { nv++; cambio = '¡Subiste al nivel ' + nv + '!'; }
        else if (errores >= 6 && nv > 1) { nv--; bajo = true; }
        nivel.set(cfg.id, nv);
        pintarNivel();
      }
      // Métricas de la partida y figurita (juegos de letras)
      let figurita = null;
      if (M) {
        M.partida({ juego: idJuego, nivel: info ? nivelJugado : null, rondas: total, errores, completa: true, subio: !!cambio, bajo, ms: msPartida });
        M.terminarEnCurso();
        if (M.DE_LETRAS.has(idJuego)) figurita = M.ganarFigurita();
      }
      partidaAbierta = false;
      msPartida = 0;
      errores = 0;
      sonido('fiesta');
      confeti();
      escena.innerHTML = '';
      const w = el('div', 'ganaste');
      w.appendChild(el('div', 'trofeo', cambio ? '🚀' : '🏆'));
      w.appendChild(el('p', null, '¡Muy bien, Rafa!'));
      if (cambio) w.appendChild(el('p', 'sube', cambio));
      if (figurita) {
        const f = el('a', 'figurita-ganada');
        f.href = '../album.html';
        f.append(el('span', 'figurita-emoji', figurita), el('span', null, '¡Nueva figurita para tu álbum!'));
        w.appendChild(f);
      }
      escena.appendChild(w);
      resp.innerHTML = '';
      resp.className = '';
      const otra = el('button', 'boton-grande', '🔁 Otra vez');
      otra.addEventListener('click', () => { activarAudio(); ronda = 0; pintarEstrellas(); siguiente(); });
      const inicio = el('a', 'boton-grande secundario', '🏠 Inicio');
      inicio.href = '../index.html';
      resp.append(otra, inicio);
      decir('¡Lo lograste, Rafa! ¡Eres un campeón!' + (cambio ? ' ' + cambio : '') + (figurita ? ' ¡Y ganaste una figurita!' : ''));
    }

    // Si sale a medias, registramos lo que alcanzó a hacer.
    window.addEventListener('pagehide', () => {
      if (!M || !partidaAbierta) return;
      if (actual && erroresPregunta > 0) registrarEjercicio(false);
      if (ronda > 0 || erroresPregunta > 0) M.partida({ juego: idJuego, nivel: info ? nv : null, rondas: ronda, errores, completa: false, ms: msPartida });
      M.terminarEnCurso();
      partidaAbierta = false;
    });

    // Pantalla de inicio: el audio en celulares necesita un primer toque.
    pintarEstrellas();
    const portada = el('div', 'portada');
    portada.appendChild(el('div', 'portada-icono', cfg.icono || '🎲'));
    portada.appendChild(el('h1', null, cfg.titulo));
    if (info) portada.appendChild(el('p', 'portada-nivel', 'Nivel ' + nv + ' · ' + info.niveles[nv - 1]));
    const jugar = el('button', 'boton-grande', '▶ ¡Jugar!');
    jugar.addEventListener('click', () => { activarAudio(); portada.remove(); siguiente(); });
    portada.appendChild(jugar);
    document.body.appendChild(portada);
    if (M && M.enPrueba()) document.body.appendChild(el('div', 'modo-prueba-aviso', 'Modo prueba · no se registra'));
  }

  /** Toma `k` elementos distintos al azar de una lista. */
  function varios(arr, k) {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
    return c.slice(0, k);
  }
  /** La correcta más `k-1` distractores de la lista, en orden al azar. */
  function mezclarCon(correcta, lista, k = 3, igual = (a, b) => a === b) {
    const otros = varios(lista.filter(x => !igual(x, correcta)), k - 1);
    return varios([correcta, ...otros], k);
  }

  return { store, NUM, decir, varios, mezclarCon, sonido, activarAudio, confeti, azar, uno, el, opciones, OBJETOS, grupoContable, juego, esperar, nivel, teclado, comoApp };
})();
