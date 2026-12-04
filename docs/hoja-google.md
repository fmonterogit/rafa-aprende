# Guardar las métricas de Rafa en una hoja de Google

Toma unos 5 minutos y se hace una sola vez, desde una computadora. Si no hay una a mano, también funciona desde el navegador del teléfono en "modo escritorio".

## 1. Crear la hoja y el script

1. Abre [sheets.new](https://sheets.new) para crear una hoja nueva y ponle de nombre **Rafa aprende – métricas**.
2. Abre el menú **Extensiones → Apps Script**.
3. Borra el código que aparece y pega todo el contenido de [`hoja-google.gs`](hoja-google.gs). En GitHub, el botón "Copy raw file" lo copia completo.
4. En la línea `const CLAVE = 'cambia-esta-clave';`, cambia `cambia-esta-clave` por una palabra secreta tuya, por ejemplo `dino-azul-2026`.
5. Guarda con el ícono 💾.

## 2. Publicarlo

1. Arriba a la derecha: **Implementar → Nueva implementación**.
2. En el engranaje ⚙️, elige **Aplicación web**.
3. Configura:
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquier usuario
4. **Implementar**. Google pedirá autorizar el acceso a tus hojas. Es tu propio script, así que acéptalo. Si aparece "Google no verificó esta app", entra en *Configuración avanzada → Ir a … (no seguro)*.
5. Copia la **URL de la aplicación web**, la que termina en `/exec`.

Para comprobar que funciona, abre esa URL en el navegador. Debe decir `"Rafa aprende: receptor de métricas listo."`.

## 3. Conectarlo en el teléfono de Rafa

1. En el sitio, baja hasta **Para papá y mamá → Guardar en hoja de Google**.
2. Pega la dirección y escribe la misma clave.
3. Marca **"Este es el aparato de Rafa"** y toca **Guardar y probar**.

Si aparece ✅, listo. Desde ese momento, cada ejercicio se anota en la hoja, con pestañas **ejercicios** y **partidas**, en cuanto el teléfono tenga internet. Lo que se jugó sin conexión se envía después.

## Qué se guarda (y qué no)

- **Ejercicios:** fecha, juego, tema, nivel, el ejercicio exacto, habilidades, si acertó a la primera, intentos, segundos, si usó ayuda y qué respondió cuando se equivocó.
- **Partidas:** juego, nivel, rondas, errores, si la terminó, si subió o bajó de nivel y minutos activos.
- **Nunca se guardan** nombres, ubicación, datos del aparato ni nada que identifique a alguien.

La clave sirve para que otra persona que abra el sitio (que es público) no pueda escribir en tu hoja. Además, solo envía datos el aparato marcado como "de Rafa".

## Si cambias el script

Después de editarlo: **Implementar → Administrar implementaciones → ✏️ → Versión: Nueva versión → Implementar**. Así la URL se mantiene igual.
