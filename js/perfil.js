/*
 * Perfil de Rafa: con qué nivel empieza cada juego personalizado.
 * El nivel sube solo cuando termina una partida con 0 o 1 errores,
 * y baja (sin decírselo) si tuvo 6 errores o más.
 * Desde la portada ("Para papá y mamá") se puede cambiar a mano.
 *
 * Punto de partida (diciembre 2026, pre escolar):
 *  - Cuenta y reconoce números de 2 cifras sin problema; de 3 cifras falla ~20% por encima de 700.
 *  - Suma 2 números de 2 cifras casi sin fallas; con 3 sumandos se le dificulta.
 *  - Las restas de 2 cifras se le complican.
 *  - Escribe letras, números y algunas palabras cortas.
 */
const PERFIL = {
  nombre: 'Rafa',
  juegos: {
    'numeros-grandes': {
      nombre: 'Números grandes', icono: '👂',
      niveles: ['10 a 99', '100 a 699', '700 a 999', '700 a 999 difícil'],
      inicial: 3,
    },
    'bloques': {
      nombre: 'Bloques', icono: '🧱',
      niveles: ['hasta 99', '100 a 499', '500 a 999', 'con ceros'],
      inicial: 2,
    },
    'suma-tres': {
      nombre: 'Suma de tres', icono: '➕',
      niveles: ['3 chicos, hasta 20', '3 chicos', '1 grande + 2 chicos', '2 grandes + 1 chico', '3 grandes'],
      inicial: 1,
    },
    'restas': {
      nombre: 'Restas', icono: '➖',
      niveles: ['quitar unidades', 'quitar decenas', '2 cifras sin prestar', 'prestando (1 cifra)', 'prestando (2 cifras)'],
      inicial: 1,
    },
    'escribe-letras': {
      nombre: 'Escribe letras', icono: '✏️',
      niveles: ['vocales A E I O U', 'consonantes MAYÚSCULAS', 'vocales minúsculas', 'consonantes minúsculas'],
      inicial: 2,
    },
    'escribe-numeros': {
      nombre: 'Escribe números', icono: '🔢',
      niveles: ['0 a 9', '10 a 99', '100 a 999'],
      inicial: 2,
    },
    'escribe-palabras': {
      nombre: 'Escribe palabras', icono: '📝',
      niveles: ['3 letras', '4 letras', '5 y 6 letras'],
      inicial: 1,
    },
    'arma-palabra': {
      nombre: 'Arma la palabra', icono: '🧩',
      niveles: ['3 letras', '4 letras', '4–5 letras + 1 extra', '5–6 letras + 2 extras'],
      inicial: 1,
    },
  },
};
