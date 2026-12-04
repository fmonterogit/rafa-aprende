// Escribe números: repasar números de 1, 2 y 3 cifras.
Trazo.juego({
  id: 'escribe-numeros',
  titulo: 'Escribe números',
  icono: '🔢',
  contenido(nivel) {
    const [min, max] = [[0, 9], [10, 99], [100, 999]][nivel - 1];
    const n = Rafa.azar(min, max);
    return {
      texto: String(n),
      habilidades: ['escribir-numero', String(n).length + '-cifras'],
      decir: 'Repasa el número ' + n + '.',
      frase: 'Escribiste el ' + n + '.',
    };
  },
});
