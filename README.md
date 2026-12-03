# Rafa aprende 🦖

Juegos sencillos para que un niño de 4 años aprenda jugando. Es un sitio estático (HTML, CSS y JavaScript sin dependencias) publicado con GitHub Pages.

## Juegos

| Tema | Juego | Qué practica |
|---|---|---|
| Números | Contar | Contar objetos tocándolos uno por uno |
| Números | ¿Cuál es? | Reconocer el número que escucha |
| Números | Sumar | Juntar dos grupos y contar el total |
| Números | Restar | Ver cuántos quedan cuando algunos se van |

Todos los juegos hablan en español (con la voz del navegador), así que no hace falta saber leer. Cada partida tiene 5 rondas con estrellas y una celebración al final. En la portada hay ajustes para elegir números hasta 5 o hasta 10 y para apagar la voz.

## Estructura

```
index.html          portada con los temas
css/estilos.css     estilos compartidos
js/rafa.js          voz, sonidos, confeti y motor de juego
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
