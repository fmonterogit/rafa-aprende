// Contar: ¿cuántos objetos hay? Se pueden tocar para contarlos en voz alta.
Rafa.juego({
  titulo: '¡A contar!',
  icono: '🍎',
  nueva(ronda, max) {
    const n = Rafa.azar(1, max);
    const emoji = Rafa.uno(Rafa.OBJETOS);
    return {
      clave: n,
      respuesta: n,
      opciones: Rafa.opciones(n, 1, max),
      instruccion: '¿Cuántos hay? Tócalos para contar.',
      frase: 'Hay ' + Rafa.NUM[n] + '.',
      render(escena) {
        escena.appendChild(Rafa.grupoContable(n, emoji, { n: 0 }));
      },
    };
  },
});
