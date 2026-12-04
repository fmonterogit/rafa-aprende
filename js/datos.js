/* Datos compartidos por los juegos de letras, colores y formas. */
const Datos = (() => {
  // ---------- Colores ----------
  // `basico: true` = los 4 primeros colores que aprende un niño.
  const COLORES = [
    { id: 'rojo', hex: '#f03e3e', basico: true, cosas: [['🍎', 'la manzana'], ['🍓', 'la fresa'], ['🚒', 'el camión de bomberos']] },
    { id: 'azul', hex: '#1c7ed6', basico: true, cosas: [['🐳', 'la ballena'], ['💙', 'el corazón'], ['🧢', 'la gorra']] },
    { id: 'amarillo', hex: '#fcc419', basico: true, cosas: [['🍌', 'el plátano'], ['🐥', 'el pollito'], ['🌟', 'la estrella']] },
    { id: 'verde', hex: '#37b24d', basico: true, cosas: [['🐸', 'la rana'], ['🥦', 'el brócoli'], ['🍀', 'el trébol']] },
    { id: 'naranja', hex: '#fd7e14', cosas: [['🍊', 'la naranja'], ['🥕', 'la zanahoria'], ['🎃', 'la calabaza']] },
    { id: 'morado', hex: '#7048e8', cosas: [['🍇', 'la uva'], ['🍆', 'la berenjena'], ['💜', 'el corazón']] },
    { id: 'rosado', hex: '#f783ac', cosas: [['🐷', 'el chanchito'], ['🌸', 'la flor'], ['🦩', 'el flamenco']] },
    { id: 'café', hex: '#8b5a2b', cosas: [['🐻', 'el oso'], ['🍫', 'el chocolate'], ['🪵', 'el tronco']] },
  ];
  function coloresActivos() {
    return Rafa.store.get('colores', 'basicos') === 'todos' ? COLORES : COLORES.filter(c => c.basico);
  }
  /** Opción de respuesta: un círculo pintado del color. */
  const opcionColor = c => ({
    id: c.id, etiqueta: c.id,
    dibujar(b) { b.classList.add('color-circulo'); b.style.background = c.hex; },
  });

  // ---------- Formas ----------
  const FORMAS = [
    { id: 'círculo', nombre: 'el círculo', basica: true, svg: '<circle cx="50" cy="50" r="42"/>' },
    { id: 'cuadrado', nombre: 'el cuadrado', basica: true, svg: '<rect x="12" y="12" width="76" height="76" rx="4"/>' },
    { id: 'triángulo', nombre: 'el triángulo', basica: true, svg: '<polygon points="50,8 95,88 5,88" stroke-linejoin="round"/>' },
    { id: 'rectángulo', nombre: 'el rectángulo', basica: true, svg: '<rect x="3" y="27" width="94" height="46" rx="4"/>' },
    { id: 'estrella', nombre: 'la estrella', svg: '<polygon points="50,4 61,38 97,38 68,59 79,93 50,72 21,93 32,59 3,38 39,38"/>' },
    { id: 'corazón', nombre: 'el corazón', svg: '<path d="M50 90C20 68 4 50 4 31 4 16 15 6 28 6c10 0 18 6 22 14 4-8 12-14 22-14 13 0 24 10 24 25 0 19-16 37-46 59z"/>' },
    { id: 'óvalo', nombre: 'el óvalo', svg: '<ellipse cx="50" cy="50" rx="46" ry="28"/>' },
    { id: 'rombo', nombre: 'el rombo', svg: '<polygon points="50,3 90,50 50,97 10,50"/>' },
  ];
  const PINTURAS = ['#f03e3e', '#1c7ed6', '#fcc419', '#37b24d', '#fd7e14', '#7048e8', '#f783ac'];
  function formasActivas() {
    return Rafa.store.get('formas', 'basicas') === 'todas' ? FORMAS : FORMAS.filter(f => f.basica);
  }
  function svgForma(f, color, clase = '') {
    return `<svg class="${clase}" viewBox="0 0 100 100" fill="${color}" aria-hidden="true">${f.svg}</svg>`;
  }
  const opcionForma = (f, color) => ({
    id: f.id, etiqueta: f.id,
    dibujar(b) { b.innerHTML = svgForma(f, color || Rafa.uno(PINTURAS)); },
  });

  // ---------- Letras ----------
  const VOCALES = ['A', 'E', 'I', 'O', 'U'];
  const ABECEDARIO = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
  // Cómo se dice cada letra en voz alta.
  const NOMBRE_LETRA = {
    A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'efe', G: 'ge', H: 'hache', I: 'i', J: 'jota', K: 'ka',
    L: 'ele', M: 'eme', N: 'ene', Ñ: 'eñe', O: 'o', P: 'pe', Q: 'cu', R: 'erre', S: 'ese', T: 'te', U: 'u',
    V: 've', W: 'doble ve', X: 'equis', Y: 'ye', Z: 'zeta',
  };
  // Palabras con dibujo, para "¿Con qué letra empieza?"
  const PALABRAS = [
    ['abeja', '🐝'], ['avión', '✈️'], ['árbol', '🌳'], ['anillo', '💍'],
    ['elefante', '🐘'], ['estrella', '⭐'], ['escoba', '🧹'],
    ['iguana', '🦎'], ['isla', '🏝️'], ['imán', '🧲'],
    ['oso', '🐻'], ['oveja', '🐑'], ['ola', '🌊'],
    ['uvas', '🍇'], ['unicornio', '🦄'],
    ['mono', '🐒'], ['mano', '✋'], ['mariposa', '🦋'], ['manzana', '🍎'],
    ['perro', '🐶'], ['pato', '🦆'], ['pez', '🐟'], ['pelota', '⚽'],
    ['sol', '☀️'], ['serpiente', '🐍'], ['silla', '🪑'],
    ['luna', '🌙'], ['león', '🦁'], ['libro', '📖'], ['limón', '🍋'],
    ['tortuga', '🐢'], ['tren', '🚂'], ['tomate', '🍅'], ['tigre', '🐯'],
    ['nube', '☁️'], ['nariz', '👃'],
    ['ballena', '🐳'], ['barco', '⛵'], ['bebé', '👶'],
    ['gato', '🐱'], ['gallina', '🐔'], ['globo', '🎈'],
    ['casa', '🏠'], ['caracol', '🐌'], ['conejo', '🐰'],
    ['dinosaurio', '🦕'], ['dado', '🎲'], ['delfín', '🐬'],
    ['foca', '🦭'], ['fresa', '🍓'], ['flor', '🌸'],
    ['ratón', '🐭'], ['rana', '🐸'], ['reloj', '⏰'],
    ['zapato', '👟'], ['zorro', '🦊'],
  ];
  const inicial = p => p.normalize('NFD').charAt(0).toUpperCase();
  const soloVocales = () => Rafa.store.get('letras', 'vocales') === 'vocales';
  function letrasActivas() {
    return soloVocales() ? VOCALES : [...new Set(PALABRAS.map(([p]) => inicial(p)))];
  }
  function palabrasActivas() {
    return soloVocales() ? PALABRAS.filter(([p]) => VOCALES.includes(inicial(p))) : PALABRAS;
  }
  const opcionLetra = l => ({
    id: l, etiqueta: 'letra ' + NOMBRE_LETRA[l],
    dibujar(b) { b.classList.add('letra'); b.textContent = l; },
  });

  // ---------- Valor posicional (centenas, decenas, unidades) ----------
  const partes = n => ({ c: Math.floor(n / 100), d: Math.floor((n % 100) / 10), u: n % 10 });
  const plural = (k, uno, varios) => k + ' ' + (k === 1 ? uno : varios);
  /** "7 centenas, 4 decenas y 1 unidad" (omite las que son cero salvo que se pida). */
  function textoPosicional(n, conCeros = false) {
    const { c, d, u } = partes(n);
    const t = [];
    if (n >= 100) t.push(plural(c, 'centena', 'centenas'));
    if (n >= 10 && (d || conCeros)) t.push(plural(d, 'decena', 'decenas'));
    if (u || conCeros || n < 10) t.push(plural(u, 'unidad', 'unidades'));
    return t.length > 1 ? t.slice(0, -1).join(', ') + ' y ' + t[t.length - 1] : t[0];
  }
  /** Número con cada cifra de su color: centenas rojo, decenas azul, unidades verde. */
  function numeroColores(n, clase = 'numero-color') {
    const s = String(n);
    const nombres = ['u', 'd', 'c'];
    const cont = Rafa.el('div', clase);
    [...s].forEach((ch, i) => cont.appendChild(Rafa.el('span', 'cifra-' + nombres[s.length - 1 - i], ch)));
    return cont;
  }
  /**
   * Bloques base 10. Si `contar` es true, tocar un bloque dice cuánto va en su grupo
   * (cien, doscientos… / diez, veinte… / uno, dos…).
   * `comp` permite dar la composición a mano (por ejemplo 14 unidades sueltas) y
   * `desordenar` mezcla todos los bloques en un solo montón.
   */
  function bloques(n, contar = true, { comp = null, desordenar = false } = {}) {
    const { c, d, u } = comp || partes(n);
    const cont = Rafa.el('div', 'bloques' + (desordenar ? ' desordenados' : ''));
    const todos = [];
    [['centena', c, 100], ['decena', d, 10], ['unidad', u, 1]].forEach(([tipo, k, valor]) => {
      if (!k) return;
      const g = Rafa.el('div', 'bl-grupo bl-' + tipo + 's');
      let cuenta = 0;
      for (let i = 0; i < k; i++) {
        const b = Rafa.el('button', 'bl ' + tipo);
        b.type = 'button';
        b.setAttribute('aria-label', tipo);
        if (contar) b.addEventListener('click', () => {
          if (b.classList.contains('contado')) return;
          b.classList.add('contado');
          cuenta++;
          Rafa.sonido('toque');
          Rafa.decir(String(cuenta * valor));
        });
        if (desordenar) todos.push(b); else g.appendChild(b);
      }
      if (!desordenar) cont.appendChild(g);
    });
    if (desordenar) Rafa.varios(todos, todos.length).forEach(b => cont.appendChild(b));
    return cont;
  }

  // ---------- Palabras para escribir y armar ----------
  // En minúscula salvo nombres propios.
  const PALABRAS_ESCRITURA = [
    ['sol', '☀️'], ['oso', '🐻'], ['pan', '🍞'], ['mar', '🌊'], ['pez', '🐟'], ['luz', '💡'], ['uva', '🍇'], ['ave', '🐦'], ['dos', '✌️'],
    ['casa', '🏠'], ['luna', '🌙'], ['gato', '🐱'], ['pato', '🦆'], ['mono', '🐒'], ['rana', '🐸'], ['pera', '🍐'], ['nube', '☁️'],
    ['foca', '🦭'], ['tren', '🚂'], ['mano', '✋'], ['dado', '🎲'], ['bota', '👢'], ['loro', '🦜'], ['vaca', '🐄'], ['lobo', '🐺'],
    ['Rafa', '🦖'], ['mamá', '👩'], ['papá', '👨'],
    ['perro', '🐶'], ['fresa', '🍓'], ['barco', '⛵'], ['cebra', '🦓'], ['limón', '🍋'], ['ratón', '🐭'], ['tigre', '🐯'],
    ['globo', '🎈'], ['libro', '📖'], ['pelota', '⚽'], ['conejo', '🐰'], ['zapato', '👟'], ['camión', '🚚'], ['helado', '🍦'],
  ];
  const largo = p => [...p].length;
  /** Palabras cuyo largo está entre `min` y `max`. */
  const palabrasDeLargo = (min, max) => PALABRAS_ESCRITURA.filter(([p]) => largo(p) >= min && largo(p) <= max);
  /** Aplica la preferencia MAYÚSCULAS / minúsculas (por defecto mayúsculas). */
  const enCaja = t => (Rafa.store.get('mayusculas', true) ? t.toUpperCase() : t);
  /** Nombre en voz alta de una letra, también con tilde (Á → a). */
  const nombreLetra = l => NOMBRE_LETRA[l.toUpperCase().normalize('NFD').charAt(0)] || l;

  // ---------- Sílabas ----------
  const PALABRAS_SILABAS = [
    ['ca-sa', '🏠'], ['lu-na', '🌙'], ['ga-to', '🐱'], ['pa-to', '🦆'], ['mo-no', '🐒'], ['ra-na', '🐸'], ['pe-ra', '🍐'],
    ['nu-be', '☁️'], ['fo-ca', '🦭'], ['ma-no', '✋'], ['da-do', '🎲'], ['bo-ta', '👢'], ['lo-ro', '🦜'], ['va-ca', '🐄'],
    ['lo-bo', '🐺'], ['Ra-fa', '🦖'], ['ma-má', '👩'], ['pa-pá', '👨'], ['co-co', '🥥'], ['ca-ma', '🛏️'], ['so-pa', '🍲'],
    ['ve-la', '🕯️'], ['pi-ña', '🍍'], ['ro-sa', '🌹'], ['sa-po', '🐸'], ['ta-za', '☕'], ['mo-to', '🏍️'], ['to-ro', '🐂'],
    ['pe-lo-ta', '⚽'], ['co-ne-jo', '🐰'], ['za-pa-to', '👟'], ['he-la-do', '🍦'], ['to-ma-te', '🍅'], ['pa-lo-ma', '🕊️'],
    ['ga-lle-ta', '🍪'], ['ji-ra-fa', '🦒'], ['ca-ba-llo', '🐴'], ['gu-sa-no', '🐛'], ['pá-ja-ro', '🐦'], ['ma-le-ta', '🧳'],
    ['ma-ri-po-sa', '🦋'], ['ca-mi-se-ta', '👕'], ['te-lé-fo-no', '☎️'], ['ca-ra-me-lo', '🍬'], ['to-bo-gán', '🛝'],
  ];
  const silabasDe = p => p.split('-');
  const juntar = p => p.replace(/-/g, '');
  // Sílabas directas (consonante + vocal) para escuchar y como distractores.
  const CONSONANTES_SILABAS = { basicas: ['m', 'p', 's', 'l'], medias: ['m', 'p', 's', 'l', 't', 'n'], todas: ['m', 'p', 's', 'l', 't', 'n', 'd', 'b', 'r', 'f', 'v', 'g', 'c'] };
  const VOC = ['a', 'e', 'i', 'o', 'u'];
  function silabaValida(s) { return !/^(ce|ci|ge|gi)$/.test(s); } // evitamos sonidos que cambian
  function todasLasSilabas(consonantes) {
    const r = [];
    consonantes.forEach(c => VOC.forEach(v => { const s = c + v; if (silabaValida(s)) r.push(s); }));
    return r;
  }
  /** Una palabra con dibujo que empiece con esa sílaba, si hay. */
  const palabraQueEmpieza = sil => PALABRAS_SILABAS.find(([p]) => p.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').startsWith(sil + '-'));

  return {
    COLORES, coloresActivos, opcionColor,
    FORMAS, PINTURAS, formasActivas, svgForma, opcionForma,
    VOCALES, ABECEDARIO, NOMBRE_LETRA, PALABRAS, inicial, letrasActivas, palabrasActivas, opcionLetra,
    partes, textoPosicional, numeroColores, bloques,
    PALABRAS_ESCRITURA, palabrasDeLargo, enCaja, nombreLetra,
    PALABRAS_SILABAS, silabasDe, juntar, CONSONANTES_SILABAS, VOC, todasLasSilabas, palabraQueEmpieza,
  };
})();
