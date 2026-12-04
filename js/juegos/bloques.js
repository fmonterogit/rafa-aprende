// Bloques: ¿qué número forman las centenas, decenas y unidades? Se responde escribiendo el número.
// Niveles 5 y 6 rompen la "técnica" de anotar grupo por grupo: bloques desordenados,
// y más de 9 unidades sueltas que hay que agrupar en una decena.
function conCero() {
  const c = Rafa.azar(1, 9);
  return Rafa.uno([c * 100 + Rafa.azar(1, 9), c * 100 + Rafa.azar(1, 9) * 10]);
}

function ejercicioBloques(nivel) {
  if (nivel === 1) return { n: Rafa.azar(11, 99) };
  if (nivel === 2) return { n: Rafa.azar(100, 499) };
  if (nivel === 3) return { n: Rafa.azar(500, 999) };
  if (nivel === 4) return { n: conCero() };
  if (nivel === 5) return { n: Rafa.uno([Rafa.azar(100, 999), conCero()]), desordenar: true };
  // Nivel 6: entre 10 y 19 unidades sueltas
  const c = Rafa.azar(1, 8), d = Rafa.azar(0, 8), u = Rafa.azar(10, 19);
  return { n: c * 100 + d * 10 + u, comp: { c, d, u } };
}

const plural = (k, s, p) => k + ' ' + (k === 1 ? s : p);
const textoComp = ({ c, d, u }) => plural(c, 'centena', 'centenas') + ', ' + plural(d, 'decena', 'decenas') + ' y ' + plural(u, 'unidad', 'unidades');

Rafa.juego({
  id: 'bloques',
  titulo: '¿Qué número es?',
  icono: '🧱',
  nueva(ronda, max, nivel) {
    const e = ejercicioBloques(nivel);
    const n = e.n;
    const comp = e.comp || Datos.partes(n);
    let etiquetas;
    const habilidades = ['valor-posicional'];
    if (String(n).includes('0')) habilidades.push('con-ceros');
    if (e.desordenar) habilidades.push('desordenado');
    if (e.comp) habilidades.push('agrupar-unidades');
    return {
      clave: n,
      ejercicio: textoComp(comp) + (e.desordenar ? ' (desordenados)' : ''),
      habilidades,
      respuesta: n,
      teclado: true,
      largo: 3,
      instruccion: e.desordenar ? 'Los bloques están mezclados. ¿Qué número forman?' : '¿Qué número forman los bloques? Escríbelo.',
      frase: 'Es el ' + n + '.',
      render(escena) {
        escena.appendChild(Rafa.el('div', 'leyenda', '🟥 cien · 🟦 diez · 🟩 uno'));
        escena.appendChild(Datos.bloques(n, true, { comp: e.comp, desordenar: e.desordenar }));
        etiquetas = Rafa.el('div', 'posicional oculto', textoComp(comp));
        escena.appendChild(etiquetas);
      },
      pista() {
        etiquetas.classList.remove('oculto');
        if (e.comp) {
          etiquetas.textContent = textoComp(comp) + ' → ' + comp.u + ' unidades son 1 decena y ' + (comp.u - 10) + ' unidades';
          Rafa.decir(comp.u + ' unidades son una decena y ' + (comp.u - 10) + ' unidades. Junta la decena con las otras.');
        } else {
          Rafa.decir('Mira: ' + textoComp(comp) + '.');
        }
      },
      alAcertar(escena) {
        etiquetas.classList.remove('oculto');
        escena.appendChild(Datos.numeroColores(n, 'numero-color chico'));
      },
    };
  },
});
