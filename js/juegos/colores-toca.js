// Colores: escucha un color y toca el círculo de ese color.
Rafa.juego({
  titulo: 'Toca el color',
  icono: '🎨',
  nueva() {
    const lista = Datos.coloresActivos();
    const c = Rafa.uno(lista);
    const instruccion = 'Toca el color ' + c.id + '.';
    return {
      clave: c.id,
      respuesta: c.id,
      opciones: Rafa.mezclarCon(c, lista).map(Datos.opcionColor),
      instruccion,
      frase: '¡Ese es el ' + c.id + '!',
      render(escena) {
        const oreja = Rafa.el('button', 'oreja', '👂');
        oreja.type = 'button';
        oreja.setAttribute('aria-label', 'Escuchar otra vez');
        oreja.addEventListener('click', () => { Rafa.activarAudio(); Rafa.decir(instruccion); });
        escena.appendChild(oreja);
      },
      alAcertar(escena) {
        escena.innerHTML = '';
        const p = Rafa.el('div', 'palabra', c.id);
        p.style.color = c.hex;
        escena.appendChild(p);
      },
    };
  },
});
