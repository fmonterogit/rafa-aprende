// Números grandes: escucha un número de 2 o 3 cifras y elige el correcto.
// Los distractores son números que se confunden fácil (cifras cambiadas de lugar, ±10, ±100).
const RANGOS = [[10, 99], [100, 699], [700, 999], [700, 999]];

function confusables(n, min, max) {
  const s = String(n).split('');
  const c = new Set();
  const add = x => { if (x >= min && x <= max && x !== n) c.add(x); };
  // Cifras cambiadas de lugar: 741 → 714, 471, 147…
  for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) {
    const t = [...s]; [t[i], t[j]] = [t[j], t[i]];
    if (t[0] !== '0') add(Number(t.join('')));
  }
  // Una sola cifra distinta
  [10, -10, 100, -100, 1, -1].forEach(d => add(n + d));
  // Ceros: 704 ↔ 740 ↔ 74
  if (s.length === 3) { add(Number(s[0] + '0' + s[2])); add(Number(s[0] + s[1] + '0')); }
  return [...c];
}

Rafa.juego({
  id: 'numeros-grandes',
  titulo: 'Números grandes',
  icono: '👂',
  nueva(ronda, max, nivel) {
    const [min, mx] = RANGOS[nivel - 1];
    const n = Rafa.azar(min, mx);
    const k = nivel >= 4 ? 4 : 3;
    let distract = confusables(n, min, mx);
    // En los niveles 1–3 mezclamos uno confuso con uno más "fácil".
    if (nivel < 4) distract = [Rafa.uno(distract), Rafa.azar(min, mx)].filter(x => x !== n);
    const ops = Rafa.varios([...new Set([n, ...Rafa.varios(distract, k - 1)])], k);
    while (ops.length < k) { const x = Rafa.azar(min, mx); if (!ops.includes(x)) ops.push(x); }
    const instruccion = 'Toca el número ' + n + '.';
    return {
      clave: n,
      habilidades: ['reconocer-numero', n >= 700 ? 'mayor-700' : n >= 100 ? '3-cifras' : '2-cifras'].concat(String(n).includes('0') ? ['con-cero'] : []),
      respuesta: n,
      opciones: Rafa.varios(ops, k),
      instruccion,
      frase: n + '. ' + Datos.textoPosicional(n) + '.',
      render(escena) {
        const oreja = Rafa.el('button', 'oreja', '👂');
        oreja.type = 'button';
        oreja.setAttribute('aria-label', 'Escuchar otra vez');
        oreja.addEventListener('click', () => { Rafa.activarAudio(); Rafa.decir(instruccion); });
        escena.appendChild(oreja);
      },
      alAcertar(escena) {
        escena.innerHTML = '';
        escena.appendChild(Datos.numeroColores(n));
        escena.appendChild(Rafa.el('div', 'posicional', Datos.textoPosicional(n)));
      },
    };
  },
});
