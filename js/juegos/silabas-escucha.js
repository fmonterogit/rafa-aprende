// Escucha la sílaba: oye "ma" y toca la sílaba correcta.
// Nivel 1: misma consonante, cambia la vocal (ma, me, mo). Nivel 2: misma vocal, cambia la consonante (ma, pa, sa).
Rafa.juego({
  id: 'silabas-escucha',
  titulo: 'Escucha la sílaba',
  icono: '👂',
  nueva(ronda, max, nivel) {
    let correcta, otras, tipo;
    if (nivel === 1) {
      const c = Rafa.uno(Datos.CONSONANTES_SILABAS.basicas);
      const v = Rafa.varios(Datos.VOC, 3);
      correcta = c + v[0]; otras = [c + v[1], c + v[2]]; tipo = 'misma-consonante';
    } else if (nivel === 2) {
      const v = Rafa.uno(Datos.VOC);
      const cs = Rafa.varios(Datos.CONSONANTES_SILABAS.medias, 3);
      correcta = cs[0] + v; otras = [cs[1] + v, cs[2] + v]; tipo = 'misma-vocal';
    } else {
      const todas = Datos.todasLasSilabas(Datos.CONSONANTES_SILABAS.todas);
      correcta = Rafa.uno(todas);
      otras = Rafa.varios(todas.filter(s => s !== correcta && (s[0] === correcta[0] || s[1] === correcta[1])), nivel === 4 ? 3 : 2);
      tipo = 'mezcla';
    }
    const caja = s => Datos.enCaja(s);
    const opciones = Rafa.varios([correcta, ...otras], otras.length + 1).map(s => ({
      id: s, etiqueta: s,
      dibujar(b) { b.classList.add('letra', 'silaba'); b.textContent = caja(s); },
    }));
    const instruccion = 'Toca la sílaba ' + correcta + '.';
    const ejemplo = Datos.palabraQueEmpieza(correcta);
    return {
      clave: correcta,
      ejercicio: correcta,
      habilidades: ['silabas', tipo],
      respuesta: correcta,
      opciones,
      instruccion,
      frase: ejemplo ? correcta + ', de ' + Datos.juntar(ejemplo[0]) + '.' : '¡' + correcta + '!',
      render(escena) {
        const oreja = Rafa.el('button', 'oreja', '👂');
        oreja.type = 'button';
        oreja.setAttribute('aria-label', 'Escuchar otra vez');
        oreja.addEventListener('click', () => { Rafa.activarAudio(); Rafa.decir(instruccion); });
        escena.appendChild(oreja);
      },
      alAcertar(escena) {
        escena.innerHTML = '';
        escena.appendChild(Rafa.el('div', 'letra-gigante', caja(correcta)));
        if (ejemplo) {
          const p = Rafa.el('div', 'palabra');
          const [prim, ...resto] = Datos.silabasDe(ejemplo[0]);
          p.innerHTML = ejemplo[1] + ' <span class="inicial">' + caja(prim) + '</span>' + caja(resto.join(''));
          escena.appendChild(p);
        }
      },
    };
  },
});
