# Rafa aprende 🦖

Juegos sencillos para que un niño de 4 años aprenda jugando. Es un sitio estático (HTML, CSS y JavaScript sin dependencias) publicado con GitHub Pages.

## Juegos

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
js/datos.js         colores, formas, letras y palabras
js/juegos/*.js      la lógica de cada juego
juegos/*.html       página de cada juego
```

## Agregar un juego nuevo

1. Copia `juegos/contar.html` con otro nombre y cambia el script del final.
2. Crea `js/juegos/<nombre>.js` llamando a `Rafa.juego({ titulo, icono, nueva(ronda, max) { ... } })`. `nueva` devuelve `respuesta`, `opciones`, `instruccion`, `render(escena)` y, si quieres, `frase` y `alAcertar`.
3. Agrega la tarjeta en `index.html`.

## Probar en local

```
python3 -m http.server
```
y abre http://localhost:8000.
