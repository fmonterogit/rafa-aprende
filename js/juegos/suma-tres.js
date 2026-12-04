// Suma de tres: tres sumandos, con ayuda paso a paso.
// Los niveles separan las sumas que NO pasan de decena de las que SÍ pasan (8 + 5 → 13),
// y la ayuda enseña a completar 10: 8 + 5 = 8 + 2 + 3.

// Cambia de decena: 8 + 5 = 13 (pasa) o 7 + 3 = 10 (llega justo a la siguiente).
const cambiaDecena = (x, y) => Math.floor(x / 10) !== Math.floor((x + y) / 10);
// Para la ayuda "completar 10" solo cuando pasa de largo (si llega justo, no hace falta partir).
const pasaDecena = (x, y) => cambiaDecena(x, y) && (x + y) % 10 !== 0;
const cruza = ([a, b, c]) => cambiaDecena(a, b) || cambiaDecena(a + b, c);

function sumandos(nivel) {
  const chico = () => Rafa.azar(1, 9);
  const grande = () => Rafa.azar(10, 39);
  for (let t = 0; t < 5000; t++) {
    let n;
    if (nivel <= 2) n = [chico(), chico(), chico()];
    else if (nivel <= 4) n = [grande(), chico(), chico()];
    else if (nivel === 5) n = Rafa.varios([grande(), grande(), chico()], 3);
    else n = [grande(), grande(), grande()];
    const s = n[0] + n[1] + n[2];
    if (s > 99) continue;
    if ((nivel === 1 || nivel === 3) && cruza(n)) continue;   // sin pasar la decena
    if ((nivel === 2 || nivel === 4) && !cruza(n)) continue;  // pasando la decena
    if (nivel === 2 && s > 20) continue;
    return n;
  }
  return [2, 3, 4];
}

/** Un paso de la ayuda: "8 + 5 = 13", o si pasa de decena "8 + 2 + 3 = 10 + 3 = 13". */
function pasoHTML(x, y, mostrarResultado) {
  const r = mostrarResultado ? String(x + y) : '?';
  if (!pasaDecena(x, y)) return `${x} + ${y} = ${r}`;
  const falta = 10 - (x % 10);
  const diez = x + falta;
  return `${x} + <span class="completa">${falta}</span> + ${y - falta} = <span class="completa">${diez}</span> + ${y - falta} = ${r}`;
}
function pasoVoz(x, y) {
  if (!pasaDecena(x, y)) return x + ' más ' + y + '.';
  const falta = 10 - (x % 10);
  return x + ' más ' + y + ': a ' + x + ' le faltan ' + falta + ' para llegar a ' + (x + falta) + '. Del ' + y + ' te quedan ' + (y - falta) + '.';
}

Rafa.juego({
  id: 'suma-tres',
  titulo: 'Suma de tres',
  icono: '➕',
  nueva(ronda, max, nivel) {
    const [a, b, c] = sumandos(nivel);
    const total = a + b + c;
    let pasoEl, ayudaBtn, incognita;
    const pregunta = {
      clave: [a, b, c].join('+'),
      ejercicio: a + ' + ' + b + ' + ' + c,
      habilidades: ['suma-3', cruza([a, b, c]) ? 'pasa-decena' : 'sin-pasar-decena', nivel <= 2 ? 'numeros-chicos' : 'con-2-cifras'],
      respuesta: total,
      teclado: true,
      largo: 2,
      instruccion: a + ' más ' + b + ' más ' + c + '. ¿Cuánto es?',
      frase: a + ' más ' + b + ' más ' + c + ' son ' + total + '.',
      render(escena) {
        // Con números chicos mostramos puntitos que se pueden tocar para contar.
        if (nivel <= 2) {
          const contador = { n: 0 };
          const fila = Rafa.el('div', 'fila');
          fila.append(
            Rafa.grupoContable(a, '🔴', contador, 'mini'), Rafa.el('span', 'signo chico', '+'),
            Rafa.grupoContable(b, '🔵', contador, 'mini'), Rafa.el('span', 'signo chico', '+'),
            Rafa.grupoContable(c, '🟢', contador, 'mini'));
          escena.appendChild(fila);
        }
        const ec = Rafa.el('div', 'ecuacion', a + ' + ' + b + ' + ' + c + ' = ');
        incognita = Rafa.el('span', 'incognita', '?');
        ec.appendChild(incognita);
        pasoEl = Rafa.el('div', 'paso oculto');
        pasoEl.innerHTML = `<span class="marca">${pasoHTML(a, b, true)}</span><br>${pasoHTML(a + b, c, false)}`;
        ayudaBtn = Rafa.el('button', 'ayuda', '💡 Ayuda');
        ayudaBtn.type = 'button';
        ayudaBtn.addEventListener('click', ayudar);
        escena.append(ec, pasoEl, ayudaBtn);
      },
      pista: () => ayudar(),
      alAcertar() { incognita.textContent = total; },
    };
    function ayudar() {
      if (!pasoEl.classList.contains('oculto')) return;
      pregunta.ayuda = true;
      pasoEl.classList.remove('oculto');
      ayudaBtn.remove();
      Rafa.decir('Primero, ' + pasoVoz(a, b) + ' Son ' + (a + b) + '. Ahora, ' + pasoVoz(a + b, c));
    }
    return pregunta;
  },
});
