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

  return {
    COLORES, coloresActivos, opcionColor,
    FORMAS, PINTURAS, formasActivas, svgForma, opcionForma,
    VOCALES, ABECEDARIO, NOMBRE_LETRA, PALABRAS, inicial, letrasActivas, palabrasActivas, opcionLetra,
  };
})();
