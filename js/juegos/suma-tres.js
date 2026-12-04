// Suma de tres: tres sumandos, con ayuda paso a paso (primero dos, después el tercero).
function sumandos(nivel) {
  const chico = () => Rafa.azar(1, 9);
  const grande = () => Rafa.azar(10, 39);
  for (;;) {
    let n;
    if (nivel === 1) n = [chico(), chico(), chico()];
    else if (nivel === 2) n = [chico(), chico(), chico()];
    else if (nivel === 3) n = [grande(), chico(), chico()];
    else if (nivel === 4) n = Rafa.varios([grande(), grande(), chico()], 3);
    else n = [grande(), grande(), grande()];
    const s = n[0] + n[1] + n[2];
    if (nivel === 1 && s > 20) continue;
    if (s > 99) continue;
    return n;
  }
}

Rafa.juego({
  id: 'suma-tres',
  titulo: 'Suma de tres',
  icono: '➕',
  nueva(ronda, max, nivel) {
    const [a, b, c] = sumandos(nivel);
    const total = a + b + c;
    let pasoEl, ayudaBtn, incognita;
    const ayudar = () => {
      if (!pasoEl.classList.contains('oculto')) return;
      pasoEl.classList.remove('oculto');
      ayudaBtn.remove();
      Rafa.decir('Primero suma ' + a + ' más ' + b + '. Son ' + (a + b) + '. Ahora suma ' + (a + b) + ' más ' + c + '.');
    };
    return {
      clave: [a, b, c].join('+'),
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
        pasoEl.innerHTML = `<span class="marca">${a} + ${b} = ${a + b}</span><br>${a + b} + ${c} = ?`;
        ayudaBtn = Rafa.el('button', 'ayuda', '💡 Ayuda');
        ayudaBtn.type = 'button';
        ayudaBtn.addEventListener('click', ayudar);
        escena.append(ec, pasoEl, ayudaBtn);
      },
      pista: () => ayudar(),
      alAcertar() { incognita.textContent = total; },
    };
  },
});
