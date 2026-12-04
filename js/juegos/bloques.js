// Bloques: ¿qué número forman las centenas, decenas y unidades? Se responde escribiendo el número.
function numeroBloques(nivel) {
  if (nivel === 1) return Rafa.azar(11, 99);
  if (nivel === 2) return Rafa.azar(100, 499);
  if (nivel === 3) return Rafa.azar(500, 999);
  // Nivel 4: números con un cero en medio o al final (305, 470, 908)
  const c = Rafa.azar(1, 9);
  return Rafa.uno([c * 100 + Rafa.azar(1, 9), c * 100 + Rafa.azar(1, 9) * 10, c * 100 + Rafa.azar(1, 9)]);
}

Rafa.juego({
  id: 'bloques',
  titulo: '¿Qué número es?',
  icono: '🧱',
  nueva(ronda, max, nivel) {
    const n = numeroBloques(nivel);
    let etiquetas;
    return {
      clave: n,
      respuesta: n,
      teclado: true,
      largo: 3,
      instruccion: '¿Qué número forman los bloques? Escríbelo.',
      frase: 'Es el ' + n + '.',
      render(escena) {
        escena.appendChild(Rafa.el('div', 'leyenda', '🟥 cien · 🟦 diez · 🟩 uno'));
        escena.appendChild(Datos.bloques(n));
        etiquetas = Rafa.el('div', 'posicional oculto', Datos.textoPosicional(n, true));
        escena.appendChild(etiquetas);
      },
      pista() {
        etiquetas.classList.remove('oculto');
        Rafa.decir('Mira: ' + Datos.textoPosicional(n, true) + '.');
      },
      alAcertar(escena) {
        etiquetas.classList.remove('oculto');
        escena.appendChild(Datos.numeroColores(n, 'numero-color chico'));
      },
    };
  },
});
