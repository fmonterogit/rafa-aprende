// Escribe letras: repasar letras mayúsculas y minúsculas.
const CONSONANTES = Datos.ABECEDARIO.filter(l => !Datos.VOCALES.includes(l));
Trazo.juego({
  id: 'escribe-letras',
  titulo: 'Escribe letras',
  icono: '✏️',
  contenido(nivel) {
    const lista = nivel % 2 === 1 ? Datos.VOCALES : CONSONANTES;
    const L = Rafa.uno(lista);
    const minus = nivel >= 3;
    const texto = minus ? L.toLowerCase() : L;
    const nombre = Datos.NOMBRE_LETRA[L];
    return {
      texto,
      habilidades: ['escribir-letra', minus ? 'minuscula' : 'mayuscula', Datos.VOCALES.includes(L) ? 'vocal' : 'consonante'],
      decir: 'Repasa la letra ' + nombre + (minus ? ' minúscula.' : ' mayúscula.'),
      frase: 'Escribiste la ' + nombre + '.',
    };
  },
});
