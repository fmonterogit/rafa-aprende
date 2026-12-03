// Colores: ¿de qué color es esta cosa?
Rafa.juego({
  titulo: '¿De qué color es?',
  icono: '🍓',
  nueva() {
    const lista = Datos.coloresActivos();
    const c = Rafa.uno(lista);
    const [emoji, nombre] = Rafa.uno(c.cosas);
    return {
      clave: emoji,
      respuesta: c.id,
      opciones: Rafa.mezclarCon(c, lista).map(Datos.opcionColor),
      instruccion: '¿De qué color es ' + nombre + '?',
      frase: nombre.charAt(0).toUpperCase() + nombre.slice(1) + ' es de color ' + c.id + '.',
      render(escena) {
        const f = Rafa.el('button', 'figura-grande objeto-libre', emoji);
        f.type = 'button';
        f.style.background = 'none';
        f.addEventListener('click', () => { Rafa.sonido('toque'); Rafa.decir(nombre); });
        escena.appendChild(f);
      },
      alAcertar(escena) {
        const p = Rafa.el('div', 'palabra', c.id);
        p.style.color = c.hex;
        escena.appendChild(p);
      },
    };
  },
});
