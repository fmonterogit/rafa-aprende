// Formas: busca la forma igual a la de arriba (aunque tenga otro color).
Rafa.juego({
  titulo: 'Busca la igual',
  icono: '🔷',
  nueva() {
    const lista = Datos.formasActivas();
    const f = Rafa.uno(lista);
    const [colorModelo, ...otros] = Rafa.varios(Datos.PINTURAS, 4);
    const opciones = Rafa.mezclarCon(f, lista).map((x, i) => Datos.opcionForma(x, otros[i % otros.length]));
    return {
      clave: f.id,
      respuesta: f.id,
      opciones,
      instruccion: 'Busca la forma igual a esta.',
      frase: '¡Es ' + f.nombre + '!',
      render(escena) {
        escena.innerHTML = Datos.svgForma(f, colorModelo, 'forma-grande');
      },
      alAcertar(escena) {
        escena.appendChild(Rafa.el('div', 'palabra', f.id));
      },
    };
  },
});
