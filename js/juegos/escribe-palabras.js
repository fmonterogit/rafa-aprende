// Escribe palabras: repasar palabras cortas con su dibujo.
Trazo.juego({
  id: 'escribe-palabras',
  titulo: 'Escribe palabras',
  icono: '📝',
  contenido(nivel) {
    const [min, max] = [[3, 3], [4, 4], [5, 6]][nivel - 1];
    const [palabra, emoji] = Rafa.uno(Datos.palabrasDeLargo(min, max));
    return {
      texto: Datos.enCaja(palabra),
      clave: palabra,
      habilidades: ['escribir-palabra', 'palabra-' + [...palabra].length + '-letras'],
      emoji,
      decir: 'Escribe: ' + palabra + '.',
      frase: '¡Escribiste ' + palabra + '!',
    };
  },
});
