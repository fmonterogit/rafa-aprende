// Formas: escucha el nombre de una forma y tócala.
Rafa.juego({
  titulo: 'Toca la forma',
  icono: '🔺',
  nueva() {
    const lista = Datos.formasActivas();
    const f = Rafa.uno(lista);
    const instruccion = 'Toca ' + f.nombre + '.';
    return {
      clave: f.id,
      respuesta: f.id,
      opciones: (() => {
        const colores = Rafa.varios(Datos.PINTURAS, 3);
        return Rafa.mezclarCon(f, lista).map((x, i) => Datos.opcionForma(x, colores[i]));
      })(),
      instruccion,
      frase: '¡Ese es ' + f.nombre + '!',
      render(escena) {
        const oreja = Rafa.el('button', 'oreja', '👂');
        oreja.type = 'button';
        oreja.setAttribute('aria-label', 'Escuchar otra vez');
        oreja.addEventListener('click', () => { Rafa.activarAudio(); Rafa.decir(instruccion); });
        escena.appendChild(oreja);
      },
      alAcertar(escena) {
        escena.innerHTML = Datos.svgForma(f, Rafa.uno(Datos.PINTURAS), 'forma-grande');
        escena.appendChild(Rafa.el('div', 'palabra', f.id));
      },
    };
  },
});
