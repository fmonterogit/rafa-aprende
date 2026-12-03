// Sumar: dos grupos de objetos que se juntan. Se pueden tocar todos para contar.
Rafa.juego({
  titulo: '¡A sumar!',
  icono: '➕',
  nueva(ronda, max) {
    const total = Rafa.azar(2, max);
    const a = Rafa.azar(1, total - 1);
    const b = total - a;
    const emoji = Rafa.uno(Rafa.OBJETOS);
    let incognita;
    return {
      clave: a + '+' + b,
      respuesta: total,
      opciones: Rafa.opciones(total, 1, max),
      instruccion: Rafa.NUM[a] + ' más ' + Rafa.NUM[b] + '. ¿Cuántos son?',
      frase: Rafa.NUM[a] + ' más ' + Rafa.NUM[b] + ' son ' + Rafa.NUM[total] + '.',
      render(escena) {
        const contador = { n: 0 };
        const fila = Rafa.el('div', 'fila');
        fila.append(Rafa.grupoContable(a, emoji, contador), Rafa.el('span', 'signo', '+'), Rafa.grupoContable(b, emoji, contador));
        const ec = Rafa.el('div', 'ecuacion', a + ' + ' + b + ' = ');
        incognita = Rafa.el('span', 'incognita', '?');
        ec.appendChild(incognita);
        escena.append(fila, ec);
      },
      alAcertar() { incognita.textContent = total; },
    };
  },
});
