// Letras: escucha una letra y tócala.
Rafa.juego({
  titulo: 'Encuentra la letra',
  icono: '🔤',
  nueva() {
    const lista = Datos.letrasActivas();
    const l = Rafa.uno(lista);
    const instruccion = 'Toca la letra ' + Datos.NOMBRE_LETRA[l] + '.';
    return {
      clave: l,
      respuesta: l,
      opciones: Rafa.mezclarCon(l, lista).map(Datos.opcionLetra),
      instruccion,
      frase: '¡Esa es la ' + Datos.NOMBRE_LETRA[l] + '!',
      render(escena) {
        const oreja = Rafa.el('button', 'oreja', '👂');
        oreja.type = 'button';
        oreja.setAttribute('aria-label', 'Escuchar otra vez');
        oreja.addEventListener('click', () => { Rafa.activarAudio(); Rafa.decir(instruccion); });
        escena.appendChild(oreja);
      },
      alAcertar(escena) {
        escena.innerHTML = '';
        escena.appendChild(Rafa.el('div', 'letra-gigante', l + l.toLowerCase()));
      },
    };
  },
});
