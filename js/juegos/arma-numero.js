// Arma el número: escucha (y ve) un número y lo construye agregando centenas, decenas y unidades.
function numeroArmar(nivel) {
  if (nivel === 1) return Rafa.azar(11, 99);
  if (nivel === 2) return Rafa.azar(100, 499);
  if (nivel === 3) return Rafa.azar(500, 999);
  const c = Rafa.azar(1, 9);
  return Rafa.uno([c * 100 + Rafa.azar(1, 9), c * 100 + Rafa.azar(1, 9) * 10]);
}

Rafa.juego({
  id: 'arma-numero',
  titulo: 'Arma el número',
  icono: '🏗️',
  nueva(ronda, max, nivel) {
    const n = numeroArmar(nivel);
    const meta = Datos.partes(n);
    const armado = { c: 0, d: 0, u: 0 };
    let zona, total;
    const valor = () => armado.c * 100 + armado.d * 10 + armado.u;
    function pintar() {
      zona.innerHTML = '';
      zona.appendChild(Datos.bloques(valor(), false, { comp: { ...armado } }));
      total.textContent = 'Tienes: ' + Datos.textoPosicional(valor() || 0, true).replace(/^0 centenas, /, '');
    }
    return {
      clave: n,
      ejercicio: 'armar ' + n,
      habilidades: ['valor-posicional', 'construir-numero'].concat(String(n).includes('0') ? ['con-ceros'] : []),
      respuesta: n,
      instruccion: 'Arma el número ' + n + ' con bloques.',
      frase: 'Armaste el ' + n + ': ' + Datos.textoPosicional(n) + '.',
      render(escena) {
        escena.appendChild(Datos.numeroColores(n, 'numero-color chico'));
        zona = Rafa.el('div', 'zona-armar');
        total = Rafa.el('div', 'posicional');
        escena.append(zona, total);
        pintar();
      },
      interaccion(cont, { acierto, error }) {
        const panel = Rafa.el('div', 'panel-armar');
        [['c', '🟥', 'centena', 100], ['d', '🟦', 'decena', 10], ['u', '🟩', 'unidad', 1]].forEach(([k, ic, nombre, v]) => {
          const col = Rafa.el('div', 'col-armar');
          const mas = Rafa.el('button', 'tecla mas-' + k, '+ ' + ic);
          const menos = Rafa.el('button', 'tecla borrar', '−');
          mas.type = menos.type = 'button';
          mas.setAttribute('aria-label', 'Agregar ' + nombre);
          menos.setAttribute('aria-label', 'Quitar ' + nombre);
          mas.addEventListener('click', () => {
            if (armado[k] >= 9) { Rafa.decir('Ya tienes 9. Diez ' + nombre + 's no caben aquí.'); return; }
            armado[k]++; Rafa.sonido('toque'); pintar(); Rafa.decir(String(valor()));
          });
          menos.addEventListener('click', () => { if (armado[k] > 0) { armado[k]--; pintar(); } });
          col.append(mas, menos);
          panel.appendChild(col);
        });
        const listo = Rafa.el('button', 'boton-grande', '✔ Listo');
        listo.type = 'button';
        listo.addEventListener('click', () => {
          if (valor() === n) return acierto();
          const falta = ['c', 'd', 'u'].find(k => armado[k] !== meta[k]);
          const nombre = { c: 'centenas', d: 'decenas', u: 'unidades' }[falta];
          error('Casi. Revisa las ' + nombre + '.', valor());
        });
        cont.append(panel, listo);
      },
    };
  },
});
