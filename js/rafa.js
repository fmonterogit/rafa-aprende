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
  function grupoContable(cantidad, emoji, contador) {
    const g = el('div', 'grupo');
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

  // ---------- Motor de juego ----------
  /**
   * cfg.titulo, cfg.rondas, cfg.nueva(ronda, max) -> {
   *   respuesta, opciones, instruccion, frase?, render(stage), alAcertar?(stage)
   * }
   */
  function juego(cfg) {
    const total = cfg.rondas || 5;
    const $ = s => document.querySelector(s);
    const estrellas = $('#estrellas'), escena = $('#escena'), resp = $('#respuestas');
    let ronda = 0, actual = null, bloqueado = false, ultima = null;

    $('#repetir').addEventListener('click', () => { activarAudio(); if (actual) decir(actual.instruccion); });

    function pintarEstrellas() {
      estrellas.innerHTML = '';
      for (let i = 0; i < total; i++) estrellas.appendChild(el('span', 'estrella' + (i < ronda ? ' ganada' : ''), '⭐'));
    }

    function siguiente() {
      if (ronda >= total) return fin();
      bloqueado = false;
      const max = store.get('max', 5);
      let p;
      for (let t = 0; t < 10; t++) { p = cfg.nueva(ronda, max); if (p.clave !== ultima) break; }
      ultima = p.clave;
      actual = p;
      escena.innerHTML = '';
      escena.classList.remove('entra'); void escena.offsetWidth; escena.classList.add('entra');
      p.render(escena);
      resp.innerHTML = '';
      // Una opción puede ser un número/texto, o un objeto { id, dibujar(boton), etiqueta }.
      p.opciones.forEach(o => {
        const visual = typeof o === 'object';
        const id = visual ? o.id : o;
        const b = el('button', 'respuesta' + (visual ? ' libre' : ''));
        b.type = 'button';
        if (visual) { o.dibujar(b); if (o.etiqueta) b.setAttribute('aria-label', o.etiqueta); }
        else b.textContent = String(o);
        b.addEventListener('click', () => elegir(id, b));
        resp.appendChild(b);
      });
      decir(p.instruccion);
    }

    async function elegir(n, b) {
      if (bloqueado) return;
      activarAudio();
      if (n === actual.respuesta) {
        bloqueado = true;
        b.classList.add('correcta');
        sonido('bien');
        ronda++;
        pintarEstrellas();
        if (actual.alAcertar) actual.alAcertar(escena);
        await decir(uno(ELOGIOS) + ' ' + (actual.frase || (typeof n === 'number' ? NUM[n] : '')));
        await esperar(600);
        siguiente();
      } else {
        b.classList.add('incorrecta');
        b.disabled = true;
        sonido('mal');
        decir('¡Casi! Intenta otra vez.');
      }
    }

    function fin() {
      actual = null;
      sonido('fiesta');
      confeti();
      escena.innerHTML = '';
      const w = el('div', 'ganaste');
      w.appendChild(el('div', 'trofeo', '🏆'));
      w.appendChild(el('p', null, '¡Muy bien, Rafa!'));
      escena.appendChild(w);
      resp.innerHTML = '';
      const otra = el('button', 'boton-grande', '🔁 Otra vez');
      otra.addEventListener('click', () => { activarAudio(); ronda = 0; pintarEstrellas(); siguiente(); });
      const inicio = el('a', 'boton-grande secundario', '🏠 Inicio');
      inicio.href = '../index.html';
      resp.append(otra, inicio);
      decir('¡Lo lograste, Rafa! ¡Eres un campeón!');
    }

    // Pantalla de inicio: el audio en celulares necesita un primer toque.
    pintarEstrellas();
    const portada = el('div', 'portada');
    portada.appendChild(el('div', 'portada-icono', cfg.icono || '🎲'));
    portada.appendChild(el('h1', null, cfg.titulo));
    const jugar = el('button', 'boton-grande', '▶ ¡Jugar!');
    jugar.addEventListener('click', () => { activarAudio(); portada.remove(); siguiente(); });
    portada.appendChild(jugar);
    document.body.appendChild(portada);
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

  return { store, NUM, decir, varios, mezclarCon, sonido, activarAudio, confeti, azar, uno, el, opciones, OBJETOS, grupoContable, juego, esperar };
})();
