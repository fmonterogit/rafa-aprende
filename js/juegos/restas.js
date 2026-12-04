// Restas de 2 cifras, en escalones. Los bloques se pueden tocar para quitarlos,
// y una decena se puede "romper" en 10 unidades cuando no alcanzan (prestar).
function resta(nivel) {
  for (;;) {
    let a, b;
    if (nivel === 1) { a = Rafa.azar(11, 99); b = Rafa.azar(1, a % 10); }               // 27 − 4
    else if (nivel === 2) { a = Rafa.azar(20, 99); b = 10 * Rafa.azar(1, Math.floor(a / 10) - 1); } // 56 − 30
    else if (nivel === 3) {                                                             // 58 − 23
      a = Rafa.azar(21, 99);
      b = 10 * Rafa.azar(1, Math.floor(a / 10) - 1) + Rafa.azar(0, a % 10);
    } else if (nivel === 4) {                                                           // 32 − 7
      a = 10 * Rafa.azar(2, 9) + Rafa.azar(0, 8);
      b = Rafa.azar(a % 10 + 1, 9);
    } else {                                                                            // 52 − 18
      const t = Rafa.azar(3, 9), u = Rafa.azar(0, 8);
      a = 10 * t + u;
      b = 10 * Rafa.azar(1, t - 2) + Rafa.azar(u + 1, 9);
    }
    if (a % 10 === 0 && nivel === 1) continue;
    if (b >= 1 && b < a) return [a, b];
  }
}

Rafa.juego({
  id: 'restas',
  titulo: 'Restas',
  icono: '➖',
  nueva(ronda, max, nivel) {
    const [a, b] = resta(nivel);
    const queda = a - b;
    let incognita, contadorEl, zona, romper, quitado = 0, avisado = false;

    function actualizar() {
      contadorEl.textContent = 'Quitaste: ' + quitado + ' de ' + b;
      contadorEl.classList.toggle('listo', quitado === b);
      const decenasLibres = zona.querySelectorAll('.bl.decena:not(.quitado)').length;
      romper.disabled = decenasLibres === 0;
      if (quitado === b && !avisado) {
        avisado = true;
        Rafa.decir('¡Quitaste ' + b + '! Ahora cuenta los que quedan.');
      } else if (quitado > b) {
        Rafa.decir('Quitaste demasiados. Toca uno para devolverlo.');
      }
    }
    function bloque(tipo) {
      const el = Rafa.el('button', 'bl ' + tipo);
      el.type = 'button';
      el.addEventListener('click', () => {
        const valor = tipo === 'decena' ? 10 : 1;
        el.classList.toggle('quitado');
        quitado += el.classList.contains('quitado') ? valor : -valor;
        Rafa.sonido('toque');
        actualizar();
      });
      return el;
    }

    return {
      clave: a + '-' + b,
      ejercicio: a + ' − ' + b,
      habilidades: ['resta', a % 10 < b % 10 ? 'prestando' : 'sin-prestar', b >= 10 ? 'resta-2-cifras' : 'resta-1-cifra'],
      respuesta: queda,
      teclado: true,
      largo: 2,
      instruccion: 'Tienes ' + a + '. Quita ' + b + '. ¿Cuánto queda?',
      frase: a + ' menos ' + b + ' son ' + queda + '.',
      render(escena) {
        const ec = Rafa.el('div', 'ecuacion', a + ' − ' + b + ' = ');
        incognita = Rafa.el('span', 'incognita', '?');
        ec.appendChild(incognita);

        zona = Rafa.el('div', 'bloques');
        const dec = Rafa.el('div', 'bl-grupo bl-decenas');
        const uni = Rafa.el('div', 'bl-grupo bl-unidades');
        for (let i = 0; i < Math.floor(a / 10); i++) dec.appendChild(bloque('decena'));
        for (let i = 0; i < a % 10; i++) uni.appendChild(bloque('unidad'));
        zona.append(dec, uni);

        const herramientas = Rafa.el('div', 'fila');
        contadorEl = Rafa.el('div', 'contador-quitar');
        romper = Rafa.el('button', 'ayuda', '🔨 Romper una decena');
        romper.type = 'button';
        romper.addEventListener('click', () => {
          const d = zona.querySelector('.bl.decena:not(.quitado)');
          if (!d) return;
          d.remove();
          for (let i = 0; i < 10; i++) { const u = bloque('unidad'); u.classList.add('nueva'); uni.appendChild(u); }
          Rafa.sonido('bien');
          Rafa.decir('Una decena son diez unidades.');
          actualizar();
        });
        // El martillo aparece desde el nivel 4, cuando hay que prestar.
        if (nivel < 4) romper.classList.add('oculto');
        herramientas.append(contadorEl, romper);
        escena.append(ec, zona, herramientas);
        actualizar();
      },
      pista() {
        const msg = a % 10 < b % 10 && b >= 1
          ? 'No alcanzan las unidades. Rompe una decena y quita ' + b + '.'
          : 'Toca los bloques para quitar ' + b + ', y cuenta los que quedan.';
        Rafa.decir(msg);
      },
      alAcertar() { incognita.textContent = queda; },
    };
  },
});
