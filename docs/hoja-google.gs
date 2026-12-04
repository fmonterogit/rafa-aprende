/**
 * Rafa aprende — receptor de métricas para Google Sheets.
 *
 * Cómo instalarlo:
 *  1. Crea una hoja de cálculo nueva en Google Drive (por ejemplo "Rafa aprende – métricas").
 *  2. Menú Extensiones → Apps Script. Borra lo que haya y pega todo este archivo.
 *  3. Cambia CLAVE por una palabra secreta tuya (la misma que pondrás en el sitio).
 *  4. Guarda (ícono de disquete). Luego Implementar → Nueva implementación →
 *     tipo "Aplicación web" → Ejecutar como: Yo → Quién tiene acceso: Cualquier usuario → Implementar.
 *     Google pedirá autorizar el acceso a tus hojas: acepta (es tu propio script).
 *  5. Copia la URL de la aplicación web (termina en /exec) y pégala en el sitio,
 *     en "Para papá y mamá" → "Guardar en hoja de Google", desde el teléfono de Rafa.
 *
 * Solo escribe en esta hoja. No recibe nombres, ubicación ni datos del aparato.
 */
const CLAVE = 'cambia-esta-clave';

const COLUMNAS = {
  ejercicios: ['id', 'fecha', 'juego', 'tema', 'nivel', 'ejercicio', 'habilidades', 'acierto_a_la_primera',
    'resuelto', 'intentos', 'segundos', 'uso_ayuda', 'respuestas_equivocadas'],
  partidas: ['id', 'fecha', 'juego', 'tema', 'nivel', 'rondas', 'errores', 'completa', 'subio_nivel', 'bajo_nivel', 'minutos_activos'],
};

function doPost(e) {
  try {
    const datos = JSON.parse(e.postData.contents);
    if (datos.clave !== CLAVE) return responder({ ok: false, error: 'clave incorrecta' });
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const filas = { ejercicios: [], partidas: [] };
      const vistos = idsExistentes();
      (datos.eventos || []).forEach(ev => {
        if (vistos.has(ev.id)) return; // ya estaba (reintento)
        const fecha = new Date(ev.t);
        if (ev.tipo === 'ejercicio') {
          filas.ejercicios.push([ev.id, fecha, ev.juego, ev.tema, ev.nivel, ev.ejercicio, (ev.habilidades || []).join(', '),
            ev.acierto, ev.resuelto, ev.intentos, Math.round(ev.ms / 100) / 10, ev.ayuda, (ev.errores || []).join(' | ')]);
        } else if (ev.tipo === 'partida') {
          filas.partidas.push([ev.id, fecha, ev.juego, ev.tema, ev.nivel, ev.rondas, ev.errores, ev.completa,
            ev.subio, ev.bajo, Math.round(ev.ms / 6000) / 10]);
        }
      });
      Object.keys(filas).forEach(nombre => {
        if (!filas[nombre].length) return;
        const hoja = hojaDe(nombre);
        hoja.getRange(hoja.getLastRow() + 1, 1, filas[nombre].length, COLUMNAS[nombre].length).setValues(filas[nombre]);
      });
      return responder({ ok: true, recibidos: filas.ejercicios.length + filas.partidas.length });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return responder({ ok: false, error: String(err) });
  }
}

/** Para probar en el navegador que la URL funciona. */
function doGet() {
  return responder({ ok: true, mensaje: 'Rafa aprende: receptor de métricas listo.' });
}

function hojaDe(nombre) {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(nombre);
  if (!hoja) {
    hoja = libro.insertSheet(nombre);
    hoja.appendRow(COLUMNAS[nombre]);
    hoja.setFrozenRows(1);
    hoja.getRange(1, 1, 1, COLUMNAS[nombre].length).setFontWeight('bold');
  }
  return hoja;
}

function idsExistentes() {
  const ids = new Set();
  ['ejercicios', 'partidas'].forEach(nombre => {
    const hoja = hojaDe(nombre);
    const n = hoja.getLastRow() - 1;
    if (n <= 0) return;
    // Solo miramos las últimas 2000 filas: alcanza para detectar reintentos.
    const desde = Math.max(2, hoja.getLastRow() - 1999);
    hoja.getRange(desde, 1, hoja.getLastRow() - desde + 1, 1).getValues().forEach(r => ids.add(r[0]));
  });
  return ids;
}

function responder(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
