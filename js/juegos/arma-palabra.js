// Arma la palabra: tocar las letras en orden para escribir la palabra del dibujo.
const NIVELES_ARMA = [
  { min: 3, max: 3, extra: 0 },
  { min: 4, max: 4, extra: 0 },
  { min: 4, max: 5, extra: 1 },
  { min: 5, max: 6, extra: 2 },
];

Rafa.juego({
  id: 'arma-palabra',
  titulo: 'Arma la palabra',
  icono: '🧩',
  nueva(ronda, max, nivel) {
    const cfg = NIVELES_ARMA[nivel - 1];
    const [palabra, emoji] = Rafa.uno(Datos.palabrasDeLargo(cfg.min, cfg.max));
    const letras = [...Datos.enCaja(palabra)];
    let ranuras;
    return {
      clave: palabra,
      ejercicio: palabra,
      habilidades: ['deletrear', 'palabra-' + letras.length + '-letras'],
      respuesta: palabra,
      instruccion: 'Arma la palabra ' + palabra + '.',
      frase: '¡' + palabra + '!',
      render(escena) {
        const f = Rafa.el('button', 'figura-mediana', emoji);
        f.type = 'button';
        f.addEventListener('click', () => Rafa.decir(palabra));
        ranuras = Rafa.el('div', 'ranuras');
        letras.forEach(() => ranuras.appendChild(Rafa.el('span', 'ranura', '')));
        escena.append(f, ranuras);
      },
      interaccion(cont, { acierto, error }) {
        // Fichas: las letras de la palabra + letras extra que no están en ella.
        const sinTilde = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
        const usadas = new Set(letras.map(l => sinTilde(l).toUpperCase()));
        const extras = Rafa.varios(Datos.ABECEDARIO.filter(l => !usadas.has(l)), cfg.extra)
          .map(l => (Rafa.store.get('mayusculas', true) ? l : l.toLowerCase()));
        let pos = 0;
        const fichas = Rafa.el('div', 'fichas');
        Rafa.varios([...letras, ...extras], letras.length + extras.length).forEach(l => {
          const b = Rafa.el('button', 'ficha', l);
          b.type = 'button';
          b.addEventListener('click', () => {
            if (b.disabled) return;
            if (l === letras[pos]) {
              ranuras.children[pos].textContent = l;
              ranuras.children[pos].classList.add('llena');
              b.disabled = true;
              b.classList.add('usada');
              pos++;
              Rafa.sonido('toque');
              if (pos === letras.length) acierto();
              else Rafa.decir(Datos.nombreLetra(l));
            } else {
              b.classList.remove('sacude'); void b.offsetWidth; b.classList.add('sacude');
              error('Esa no. ¿Cuál sigue?', l + ' en la ' + (pos + 1) + 'ª');
            }
          });
          fichas.appendChild(b);
        });
        cont.appendChild(fichas);
      },
    };
  },
});
