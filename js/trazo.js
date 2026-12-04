/*
 * Trazo: un lienzo para repasar letras, números o palabras con el dedo.
 * Revisa el trazo comparándolo con la guía:
 *  - cobertura: cuánto de la letra quedó repasado
 *  - precisión: cuánto del trazo cayó encima de la letra (con tolerancia)
 */
const Trazo = (() => {
  const FUENTE = 'Andika, "Comic Sans MS", sans-serif';
  const MIN_COBERTURA = 0.7;
  const MIN_PRECISION = 0.7;

  function crear(cont, texto) {
    const ancho = Math.min((cont.clientWidth || window.innerWidth) - 8, 640);
    const corto = [...texto].length <= 2;
    const alto = Math.min(Math.round(ancho * (corto ? 0.8 : 0.5)), 320);
    const dpr = window.devicePixelRatio || 1;
    const cv = document.createElement('canvas');
    cv.className = 'lienzo';
    cv.width = ancho * dpr; cv.height = alto * dpr;
    cv.style.width = ancho + 'px'; cv.style.height = alto + 'px';
    const g = cv.getContext('2d');
    g.scale(dpr, dpr);

    let fuente, tam, grosor;
    function medir() {
      tam = alto * 0.78;
      g.font = `700 ${tam}px ${FUENTE}`;
      const w = g.measureText(texto).width;
      if (w > ancho * 0.88) tam *= (ancho * 0.88) / w;
      fuente = `700 ${tam}px ${FUENTE}`;
      grosor = Math.max(7, tam * 0.1);
    }
    const cx = () => ancho / 2, cy = () => alto / 2 + tam * 0.06;

    const trazos = [];
    let actual = null;

    function textoGuia(ctx, relleno, borde) {
      ctx.font = fuente; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (relleno) { ctx.fillStyle = relleno; ctx.fillText(texto, cx(), cy()); }
      if (borde) { ctx.lineWidth = borde; ctx.lineJoin = 'round'; ctx.strokeStyle = relleno || '#000'; ctx.strokeText(texto, cx(), cy()); }
    }
    function pintarTrazos(ctx, w, color) {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w;
      for (const t of trazos) {
        if (t.length === 1) { ctx.beginPath(); ctx.arc(t[0][0], t[0][1], w / 2, 0, Math.PI * 2); ctx.fill(); continue; }
        ctx.beginPath(); ctx.moveTo(t[0][0], t[0][1]);
        for (let i = 1; i < t.length; i++) ctx.lineTo(t[i][0], t[i][1]);
        ctx.stroke();
      }
    }
    function redibujar() {
      g.clearRect(0, 0, ancho, alto);
      // Renglón de apoyo
      g.strokeStyle = '#e9e4f5'; g.lineWidth = 2; g.setLineDash([]);
      g.beginPath(); g.moveTo(10, cy() + tam * 0.36); g.lineTo(ancho - 10, cy() + tam * 0.36); g.stroke();
      // Guía: relleno suave + borde punteado
      textoGuia(g, '#ece5ff');
      g.setLineDash([7, 7]); g.lineWidth = 2.5; g.strokeStyle = '#b197fc';
      g.strokeText(texto, cx(), cy()); g.setLineDash([]);
      pintarTrazos(g, grosor, '#7048e8');
    }

    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', e => {
      e.preventDefault();
      try { cv.setPointerCapture(e.pointerId); } catch {}
      actual = [pos(e)]; trazos.push(actual); redibujar();
    });
    cv.addEventListener('pointermove', e => {
      if (!actual) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      (evs.length ? evs : [e]).forEach(ev => actual.push(pos(ev)));
      redibujar();
    });
    const soltar = () => { actual = null; };
    cv.addEventListener('pointerup', soltar);
    cv.addEventListener('pointercancel', soltar);

    function mascara(dibujar) {
      const c = document.createElement('canvas');
      c.width = ancho; c.height = alto;
      const x = c.getContext('2d');
      dibujar(x);
      return x.getImageData(0, 0, ancho, alto).data;
    }
    function evaluar() {
      if (!trazos.length) return { vacio: true, ok: false };
      const glifo = mascara(x => textoGuia(x, '#000'));
      const glifoAncho = mascara(x => textoGuia(x, '#000', grosor * 1.8));
      const tintaAncha = mascara(x => pintarTrazos(x, grosor * 2.4, '#000'));
      const tinta = mascara(x => pintarTrazos(x, grosor, '#000'));
      let G = 0, Gc = 0, U = 0, Uin = 0;
      for (let i = 3; i < glifo.length; i += 8) {
        if (glifo[i] > 128) { G++; if (tintaAncha[i] > 128) Gc++; }
        if (tinta[i] > 128) { U++; if (glifoAncho[i] > 128) Uin++; }
      }
      const cobertura = G ? Gc / G : 0, precision = U ? Uin / U : 0;
      return { cobertura, precision, ok: cobertura >= MIN_COBERTURA && precision >= MIN_PRECISION };
    }

    medir();
    redibujar();
    // Cuando termina de cargar la fuente escolar, volvemos a dibujar la guía.
    if (document.fonts) document.fonts.load(`700 ${Math.round(tam)}px Andika`).then(() => { medir(); redibujar(); }).catch(() => {});

    const api = {
      lienzo: cv,
      limpiar() { trazos.length = 0; redibujar(); },
      evaluar,
      // Para pruebas automáticas
      _trazos: trazos, _redibujar: redibujar, _mascaraGlifo: () => mascara(x => textoGuia(x, '#000')), _tam: () => [ancho, alto],
    };
    cv._trazo = api;
    cont.appendChild(cv);
    return api;
  }

  /**
   * Juego de repasar. contenido(nivel) -> { texto, decir, clave, emoji? }
   */
  function juego(cfg) {
    Rafa.juego({
      id: cfg.id,
      titulo: cfg.titulo,
      icono: cfg.icono,
      nueva(ronda, max, nivel) {
        const c = cfg.contenido(nivel);
        let lienzo;
        return {
          clave: c.clave || c.texto,
          ejercicio: c.texto,
          habilidades: c.habilidades,
          respuesta: c.texto,
          instruccion: c.decir,
          frase: c.frase || '',
          render(escena) {
            if (c.emoji) {
              const f = Rafa.el('button', 'figura-mediana', c.emoji);
              f.type = 'button';
              f.addEventListener('click', () => Rafa.decir(c.decir));
              escena.appendChild(f);
            }
            lienzo = crear(escena, c.texto);
          },
          interaccion(cont, { acierto, error }) {
            const borrar = Rafa.el('button', 'boton-grande secundario', '🧽 Borrar');
            const listo = Rafa.el('button', 'boton-grande', '✔ Listo');
            borrar.type = listo.type = 'button';
            borrar.addEventListener('click', () => { lienzo.limpiar(); Rafa.sonido('toque'); });
            listo.addEventListener('click', () => {
              const r = lienzo.evaluar();
              if (r.vacio) { Rafa.decir('Repasa con tu dedo encima de las letras.'); return; }
              if (r.ok) { lienzo.lienzo.classList.add('bien'); acierto(); }
              else {
                error(r.cobertura < MIN_COBERTURA ? '¡Casi! Te faltó repasar una parte.' : '¡Casi! Trata de ir justo encima de la guía.',
                  'repasó ' + Math.round(r.cobertura * 100) + '%, encima ' + Math.round(r.precision * 100) + '%');
                lienzo.limpiar();
              }
            });
            cont.append(borrar, listo);
          },
        };
      },
    });
  }

  return { crear, juego };
})();
