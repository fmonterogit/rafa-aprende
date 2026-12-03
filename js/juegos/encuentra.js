// Encuentra el número: escucha un número y toca el que corresponde.
Rafa.juego({
  titulo: 'Encuentra el número',
  icono: '🔢',
  nueva(ronda, max) {
    const n = Rafa.azar(1, max);
    const instruccion = 'Toca el número ' + Rafa.NUM[n] + '.';
    return {
      clave: n,
      respuesta: n,
      opciones: Rafa.opciones(n, 1, max),
      instruccion,
      frase: '¡Ese es el ' + Rafa.NUM[n] + '!',
      render(escena) {
        const oreja = Rafa.el('button', 'oreja', '👂');
        oreja.type = 'button';
        oreja.setAttribute('aria-label', 'Escuchar otra vez');
        oreja.addEventListener('click', () => { Rafa.activarAudio(); Rafa.decir(instruccion); });
        escena.appendChild(oreja);
      },
      alAcertar(escena) {
        escena.innerHTML = '';
        escena.appendChild(Rafa.el('div', 'numero-gigante', String(n)));
      },
    };
  },
});
