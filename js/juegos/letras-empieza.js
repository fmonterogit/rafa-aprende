// Letras: ¿con qué letra empieza esta palabra?
Rafa.juego({
  titulo: '¿Con qué letra empieza?',
  icono: '🐝',
  nueva() {
    const [palabra, emoji] = Rafa.uno(Datos.palabrasActivas());
    const l = Datos.inicial(palabra);
    let palabraEl;
    return {
      clave: palabra,
      respuesta: l,
      opciones: Rafa.mezclarCon(l, Datos.letrasActivas()).map(Datos.opcionLetra),
      instruccion: '¿Con qué letra empieza ' + palabra + '?',
      frase: palabra + ' empieza con ' + Datos.NOMBRE_LETRA[l] + '.',
      render(escena) {
        const f = Rafa.el('button', 'figura-grande', emoji);
        f.type = 'button';
        f.style.background = 'none';
        f.addEventListener('click', () => { Rafa.sonido('toque'); Rafa.decir(palabra); });
        palabraEl = Rafa.el('div', 'palabra');
        palabraEl.innerHTML = '<span class="inicial">?</span>' + palabra.slice(1);
        escena.append(f, palabraEl);
      },
      alAcertar() {
        palabraEl.querySelector('.inicial').textContent = palabra.charAt(0).toUpperCase();
      },
    };
  },
});
