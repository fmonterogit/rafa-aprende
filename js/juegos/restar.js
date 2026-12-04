// Restar: hay varios objetos, algunos se van volando. ¿Cuántos quedan?
Rafa.juego({
  titulo: '¡A restar!',
  icono: '➖',
  nueva(ronda, max) {
    const a = Rafa.azar(2, max);
    const b = Rafa.azar(1, a - 1);
    const queda = a - b;
    const emoji = Rafa.uno(Rafa.OBJETOS);
    let incognita;
    return {
      clave: a + '-' + b,
      ejercicio: a + ' − ' + b,
      respuesta: queda,
      opciones: Rafa.opciones(queda, 0, max),
      instruccion: 'Había ' + Rafa.NUM[a] + '. Se fueron ' + Rafa.NUM[b] + '. ¿Cuántos quedan?',
      frase: Rafa.NUM[a] + ' menos ' + Rafa.NUM[b] + ' son ' + Rafa.NUM[queda] + '.',
      render(escena) {
        const grupo = Rafa.grupoContable(a, emoji, { n: 0 });
        const ec = Rafa.el('div', 'ecuacion', a + ' − ' + b + ' = ');
        incognita = Rafa.el('span', 'incognita', '?');
        ec.appendChild(incognita);
        escena.append(grupo, ec);
        // Tras un momento, los últimos `b` objetos se van volando.
        const objetos = [...grupo.children].slice(a - b);
        objetos.forEach((o, i) => setTimeout(() => o.classList.add('se-fue'), 900 + i * 250));
      },
      alAcertar() { incognita.textContent = queda; },
    };
  },
});
