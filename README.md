# Rafa aprende 🦖

Juegos sencillos para que un niño de 4 años aprenda jugando. Es un sitio estático (HTML, CSS y JavaScript sin dependencias) publicado con GitHub Pages.

## Para Rafa (personalizados, con niveles)

Juegos a la medida de su nivel. Cada juego empieza en el nivel indicado en `js/perfil.js`. **Sube un nivel** al terminar una partida con 0 o 1 errores, y **baja uno** (sin decírselo) si tuvo 6 errores o más. En la portada, en "Para papá y mamá", se ve el nivel de cada juego y se puede cambiar a mano.

| Juego | Niveles | Empieza en |
|---|---|---|
| Números grandes (escucha y elige) | 10–99 · 100–699 · 700–999 · 700–999 difícil (4 opciones confusas) | 3 |
| Bloques (centenas, decenas, unidades → escribe el número) | hasta 99 · 100–499 · 500–999 · con ceros | 2 |
| Suma de tres (con ayuda paso a paso) | 3 chicos ≤20 · 3 chicos · 1 grande + 2 chicos · 2 grandes + 1 chico · 3 grandes | 1 |
| Restas (bloques que se quitan; romper una decena) | quitar unidades · quitar decenas · 2 cifras sin prestar · prestando 1 cifra · prestando 2 cifras | 1 |
| Escribe letras (repasar con el dedo) | vocales · consonantes · vocales minúsculas · consonantes minúsculas | 2 |
| Escribe números | 0–9 · 10–99 · 100–999 | 2 |
| Escribe palabras | 3 letras · 4 letras · 5–6 letras | 1 |
| Arma la palabra (fichas en orden) | 3 letras · 4 letras · +1 letra extra · +2 extras | 1 |

La escritura se revisa sola: compara el trazo con la letra guía (cuánto se repasó y cuánto se salió).

Juegos personalizados agregados después: **Escucha la sílaba**, **Arma con sílabas** y **Arma el número**. Suma de tres separa las sumas que pasan la decena y enseña a completar 10. Bloques suma los niveles "desordenados" y "más de 9 unidades".

## Métricas de aprendizaje

Cada ejercicio queda registrado en el navegador: juego, nivel, el ejercicio exacto, habilidades, si acertó a la primera, intentos, tiempo, uso de ayuda y respuestas equivocadas. **No se guardan** nombres, ubicación ni datos del aparato (`js/metricas.js`).

- `progreso.html`: panel para papá y mamá con minutos por tema, aciertos por habilidad, lo que más costó, nivel por juego, meta de letras y exportación a CSV/JSON.
- Hoja de Google opcional: `docs/hoja-google.md` explica cómo instalar `docs/hoja-google.gs`. Solo envía datos el aparato marcado como "de Rafa", y con clave.
- Meta diaria de letras y **álbum de figuritas** (`album.html`): cada partida completa de un juego de letras, sílabas o escritura gana una figurita.

## Más juegos

| Tema | Juego | Qué practica |
|---|---|---|
| Números | Contar | Contar objetos tocándolos uno por uno |
| Números | ¿Cuál es? | Reconocer el número que escucha |
| Números | Sumar | Juntar dos grupos y contar el total |
| Números | Restar | Ver cuántos quedan cuando algunos se van |
| Colores | Toca el color | Reconocer el color que escucha |
| Colores | ¿De qué color es? | Asociar cosas reales con su color |
| Letras | Encuentra la letra | Reconocer la letra que escucha |
| Letras | ¿Con qué letra empieza? | Sonido inicial de palabras con dibujo |
| Formas | Toca la forma | Reconocer la forma que escucha |
| Formas | Busca la igual | Emparejar formas aunque cambie el color |

Todos los juegos hablan en español (con la voz del navegador), así que no hace falta saber leer. Cada partida tiene 5 rondas con estrellas y una celebración al final. En la portada, la sección "Para papá y mamá" ajusta el nivel: números hasta 5 o 10, 4 u 8 colores, vocales o todas las letras, 4 u 8 formas, y voz sí/no.

## Estructura

```
index.html          portada con los temas
css/estilos.css     estilos compartidos
js/rafa.js          voz, sonidos, confeti y motor de juego
js/datos.js         colores, formas, letras, palabras y bloques
js/perfil.js        nivel inicial de cada juego personalizado
js/trazo.js         lienzo para repasar con el dedo
js/metricas.js      registro de ejercicios, envío a la hoja, metas y figuritas
progreso.html       panel de métricas para papá y mamá
album.html          álbum de figuritas
docs/               script e instrucciones de la hoja de Google
js/juegos/*.js      la lógica de cada juego
juegos/*.html       página de cada juego
```

## Agregar un juego nuevo

1. Copia `juegos/contar.html` con otro nombre y cambia el script del final.
2. Crea `js/juegos/<nombre>.js` llamando a `Rafa.juego({ titulo, icono, nueva(ronda, max) { ... } })`. `nueva` devuelve `respuesta`, `opciones`, `instruccion`, `render(escena)` y, si quieres, `frase` y `alAcertar`.
3. Agrega la tarjeta en `index.html`.

## App instalable y a prueba de toques

- `manifest.webmanifest` + `sw.js`: se instala como app (pantalla completa, sin barra ni pestañas del navegador) y funciona sin internet. El service worker siempre busca primero la versión más nueva.
- En los juegos no hay zoom con dos dedos, ni menú de "mantener presionado", ni "tirar para recargar".
- "Modo prueba" en el panel: ese aparato deja de registrar métricas, para que papá o mamá prueben sin mezclar datos.

## Probar en local

```
python3 -m http.server
```
y abre http://localhost:8000.
