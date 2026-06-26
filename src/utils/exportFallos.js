/**
 * exportFallos — utilidades para exportar la lista filtrada de FallosResults.
 *
 * Soporta dos formatos:
 *   - CSV: descarga directa con quoting RFC 4180. Incluye BOM UTF-8 para
 *          que Excel abra los acentos correctamente.
 *   - PDF: abre una ventana nueva con HTML imprimible y dispara
 *          window.print(). El usuario elige "Guardar como PDF" en el
 *          diálogo nativo del navegador. Esta estrategia evita sumar
 *          una dependencia pesada como jsPDF/pdfmake para una sola
 *          tabla — al ser un prototipo es preferible mantener el bundle
 *          chico y aprovechar el motor de impresión del navegador.
 *
 * Las columnas exportadas son las del enunciado: cita, causa, fecha,
 * estado, más materia y expediente, que son metadatos relevantes
 * que se ven siempre en pantalla.
 */

const COLUMNS = [
  { key: "cita", label: "Cita" },
  { key: "causa", label: "Causa" },
  { key: "fecha", label: "Fecha" },
  { key: "estado", label: "Estado" },
  { key: "materia", label: "Materia" },
  { key: "expediente", label: "Expediente" },
];

function getValue(row, key) {
  const val = row?.[key];
  if (val === null || val === undefined) return "";
  return String(val);
}

/** Encierra un campo entre comillas si contiene caracteres especiales. */
function escapeCsv(value) {
  const str = String(value ?? "");
  if (/[",\n\r;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildCsv(rows) {
  const header = COLUMNS.map((c) => escapeCsv(c.label)).join(",");
  const lines = rows.map((row) =>
    COLUMNS.map((c) => escapeCsv(getValue(row, c.key))).join(",")
  );
  // BOM para que Excel detecte UTF-8.
  return "\uFEFF" + [header, ...lines].join("\r\n");
}

function todayStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
}

function describeFilters(params = {}) {
  const labels = [];
  if (params.query) labels.push(`Búsqueda: ${params.query}`);
  if (params.materia) labels.push(`Materia: ${params.materia}`);
  if (params.voz) labels.push(`Voz: ${params.voz}`);
  if (params.estado) labels.push(`Estado: ${params.estado}`);
  if (params.cita) labels.push(`Cita: ${params.cita}`);
  if (params.norma) labels.push(`Norma: ${params.norma}`);
  if (params.secretaria) labels.push(`Secretaría: ${params.secretaria}`);
  if (params.acuerdoFecha) labels.push(`Acuerdo: ${params.acuerdoFecha}`);
  else if (params.fecha) labels.push(`Fecha: ${params.fecha}`);
  if (params.soloConResena) labels.push("Solo con reseña");
  return labels;
}

/**
 * Descarga la lista filtrada como archivo CSV.
 */
export function exportFallosCsv(rows) {
  if (!rows || rows.length === 0) return;
  const csv = buildCsv(rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `fallos-${todayStamp()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Liberar memoria del blob (en algunos navegadores se necesita el
  // setTimeout para no cancelar la descarga).
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Abre una ventana nueva con la lista impresa y dispara el diálogo de
 * impresión del navegador. El usuario elige "Guardar como PDF".
 */
export function exportFallosPdf(rows, params = {}) {
  if (!rows || rows.length === 0) return;

  const win = window.open("", "_blank", "noopener,noreferrer,width=900,height=700");
  if (!win) {
    // Bloqueador de popups: avisamos y caemos en CSV como fallback razonable.
    window.alert(
      "No se pudo abrir la ventana de impresión. Revisá el bloqueador de pop-ups del navegador."
    );
    return;
  }

  const filtros = describeFilters(params);
  const fecha = new Date().toLocaleString("es-AR", {
    dateStyle: "long",
    timeStyle: "short",
  });

  const tableBody = rows
    .map(
      (row, i) => `
        <tr>
          <td class="num">${i + 1}</td>
          <td>${escapeHtml(getValue(row, "cita"))}</td>
          <td>
            <div class="causa">${escapeHtml(getValue(row, "causa"))}</div>
            <div class="meta">${escapeHtml(getValue(row, "expediente"))}</div>
          </td>
          <td class="nowrap">${escapeHtml(getValue(row, "fecha"))}</td>
          <td>${escapeHtml(getValue(row, "materia"))}</td>
          <td>${escapeHtml(getValue(row, "estado"))}</td>
        </tr>`
    )
    .join("");

  const filtrosHtml = filtros.length
    ? `<ul class="filtros">${filtros
        .map((f) => `<li>${escapeHtml(f)}</li>`)
        .join("")}</ul>`
    : `<p class="filtros vacio">Sin filtros aplicados.</p>`;

  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Exportación de fallos — ${escapeHtml(fecha)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      color: #1f2937;
      padding: 32px 28px;
      max-width: 1000px;
      margin: 0 auto;
      font-size: 12px;
      line-height: 1.5;
    }
    header { margin-bottom: 18px; border-bottom: 2px solid #0072bb; padding-bottom: 14px; }
    h1 { font-size: 18px; margin: 0 0 4px; color: #0072bb; font-weight: 600; }
    .subtitle { font-size: 11px; color: #667085; margin: 0; }
    .meta-block { margin: 14px 0 18px; font-size: 11px; color: #4b5563; display: flex; flex-wrap: wrap; gap: 18px; }
    .meta-block strong { color: #1f2937; }
    .filtros { margin: 6px 0 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px; }
    .filtros li {
      background: #e6f1fb;
      color: #0c447c;
      border: 1px solid #85b7eb;
      border-radius: 999px;
      padding: 2px 9px;
      font-size: 10px;
    }
    .filtros.vacio { color: #8a94a6; font-style: italic; font-size: 11px; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    th, td { padding: 8px 10px; text-align: left; vertical-align: top; border-bottom: 1px solid #e5e7eb; }
    th { background: #f3f6fa; font-weight: 600; color: #374151; font-size: 10px; text-transform: uppercase; letter-spacing: 0.04em; }
    .num { color: #9ca3af; width: 24px; }
    .nowrap { white-space: nowrap; }
    .causa { font-weight: 500; color: #111827; }
    .meta { font-size: 10px; color: #6b7280; margin-top: 2px; font-family: ui-monospace, SFMono-Regular, monospace; }
    footer { margin-top: 28px; padding-top: 12px; border-top: 1px solid #e5e7eb; font-size: 10px; color: #8a94a6; text-align: center; }
    @media print {
      body { padding: 0; }
      thead { display: table-header-group; }
      tr { page-break-inside: avoid; }
      @page { margin: 16mm; }
    }
  </style>
</head>
<body>
  <header>
    <h1>Resultados de búsqueda — Fallos</h1>
    <p class="subtitle">Exportado el ${escapeHtml(fecha)}</p>
  </header>

  <div class="meta-block">
    <div>
      <strong>${rows.length}</strong> resultado${rows.length === 1 ? "" : "s"}
    </div>
    <div style="flex:1; min-width: 220px;">
      <strong>Filtros aplicados:</strong>
      ${filtrosHtml}
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th class="num">#</th>
        <th>Cita</th>
        <th>Causa / Expediente</th>
        <th class="nowrap">Fecha</th>
        <th>Materia</th>
        <th>Estado</th>
      </tr>
    </thead>
    <tbody>${tableBody}</tbody>
  </table>

  <footer>
    Documento generado desde el buscador de la CSJN. Usá el diálogo de
    impresión para guardar como PDF.
  </footer>

  <script>
    // Esperamos a que pinten los estilos antes de abrir el diálogo.
    window.addEventListener("load", function () {
      setTimeout(function () { window.print(); }, 150);
    });
  </script>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
}
