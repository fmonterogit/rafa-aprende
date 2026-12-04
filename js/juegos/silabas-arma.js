// Arma con sílabas: tocar las sílabas en orden para formar la palabra del dibujo.
const NIVELES_SIL = [
  { silabas: [2], extra: 0 },
  { silabas: [2], extra: 1 },
  { silabas: [3], extra: 1 },
  { silabas: [3, 4], extra: 2 },
];

Rafa.juego({
  id: 'silabas-arma',
  titulo: 'Arma con sílabas',
  icono: '🧩',
  nueva(ronda, max, nivel) {
    const cfg = NIVELES_SIL[nivel - 1];
    const lista = Datos.PALABRAS_SILABAS.filter(([p]) => cfg.silabas.includes(Datos.silabasDe(p).length));
    const [conGuiones, emoji] = Rafa.uno(lista);
    const silabas = Datos.silabasDe(conGuiones).map(Datos.enCaja);
    const palabra = Datos.juntar(conGuiones);
    let ranuras;
    return {
      clave: palabra,
      ejercicio: conGuiones,
      habilidades: ['silabas', 'palabra-' + silabas.length + '-silabas'],
      respuesta: palabra,
      instruccion: 'Arma la palabra ' + palabra + ' con sílabas.',
      frase: Datos.silabasDe(conGuiones).join(', ') + '. ¡' + palabra + '!',
      render(escena) {
        const f = Rafa.el('button', 'figura-mediana', emoji);
        f.type = 'button';
        f.addEventListener('click', () => Rafa.decir(palabra));
        ranuras = Rafa.el('div', 'ranuras');
        silabas.forEach(() => ranuras.appendChild(Rafa.el('span', 'ranura ancha', '')));
        escena.append(f, ranuras);
      },
      interaccion(cont, { acierto, error }) {
        const base = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
        const usadas = new Set(silabas.map(base));
        const extras = Rafa.varios(Datos.todasLasSilabas(Datos.CONSONANTES_SILABAS.todas).filter(s => !usadas.has(s)), cfg.extra)
          .map(Datos.enCaja);
        let pos = 0;
        const fichas = Rafa.el('div', 'fichas');
        Rafa.varios([...silabas, ...extras], silabas.length + extras.length).forEach(s => {
          const b = Rafa.el('button', 'ficha ancha', s);
          b.type = 'button';
          b.addEventListener('click', () => {
            if (b.disabled) return;
            if (s === silabas[pos]) {
              ranuras.children[pos].textContent = s;
              ranuras.children[pos].classList.add('llena');
              b.disabled = true;
              b.classList.add('usada');
              pos++;
              Rafa.sonido('toque');
              if (pos === silabas.length) acierto();
              else Rafa.decir(base(s));
            } else {
              b.classList.remove('sacude'); void b.offsetWidth; b.classList.add('sacude');
              error('Esa no. ¿Cuál sigue?', s + ' en la ' + (pos + 1) + 'ª');
            }
          });
          fichas.appendChild(b);
        });
        cont.appendChild(fichas);
      },
    };
  },
});
