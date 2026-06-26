import { vocesHome } from "../data/homeData";

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function compact(value) {
  return normalizeText(value).replace(/\s+/g, " ");
}

const EXPEDIENTE_SIGLAS = new Set([
  "CSJ", "CIV", "CAF", "CCF", "CNE", "CSS", "CPE", "CNT", "CFP", "CCC",
  "COM", "CPF", "CPN", "FBB", "FCR", "FCB", "FCT", "FGR", "FLP", "FMP",
  "FMZ", "FPO", "FPA", "FRE", "FSA", "FRO", "FSM", "FTU",
]);

function detectExpediente(trimmed) {
  const match = trimmed.match(/^([A-Z]{2,4})\b/i);
  return match && EXPEDIENTE_SIGLAS.has(match[1].toUpperCase());
}

export function detectQueryType(q) {
  if (!q || q.trim().length < 2) return null;

  const trimmed = q.trim();
  const normalized = compact(trimmed);

  // 1. Voz jurídica exacta
  const matchedVoz = vocesHome.find((v) => compact(v) === normalized);
  if (matchedVoz) {
    return {
      type: "voz",
      label: `Voz jurídica: ${matchedVoz}`,
      hint: "Se buscará en sumarios",
      mode: "sumarios",
      params: { voice: matchedVoz },
    };
  }

  // 2. Expediente: empieza con sigla habilitada
  if (detectExpediente(trimmed)) {
    return {
      type: "expediente",
      label: "Expediente",
      hint: "Se buscará en fallos",
      mode: "fallos",
      params: { query: trimmed },
    };
  }

  // 3. ID CSJN numérico: 2024:1234
  if (/^(?:csjn\s*)?\d{4}:\d+$/i.test(trimmed)) {
    return {
      type: "id",
      label: "Parece un ID CSJN",
      hint: "Se buscará en fallos",
      mode: "fallos",
      params: { query: trimmed },
    };
  }

  // 4. Cita completa de Fallos: 350:107 o Fallos 350:107
  if (/^(?:fallos\s*:?\s*)?\d{1,4}:\d{1,5}$/i.test(trimmed)) {
    return {
      type: "cita",
      label: "Cita de Fallos",
      hint: "Se buscará en la colección de fallos",
      mode: "fallos",
      params: { query: trimmed },
    };
  }

  // 5. Predictivo de cita: 1-3 dígitos seguidos de ":" (el usuario está escribiendo el tomo)
  if (/^\d{1,3}:/.test(trimmed)) {
    return {
      type: "cita",
      label: "Cita de Fallos",
      hint: "Escribí el número de página para completar",
      mode: "fallos",
      params: { query: trimmed },
    };
  }

  // 6. Autos: contiene c/ o s/ como separadores de partes
  if (/\bc\/|\bs\//i.test(trimmed)) {
    return {
      type: "autos",
      label: "Autos",
      hint: "Se buscará en fallos",
      mode: "fallos",
      params: { query: trimmed },
    };
  }

  // 7. Texto libre
  return {
    type: "texto",
    label: "Búsqueda general",
    hint: "Se buscará en fallos",
    mode: "ambos",
    params: { query: trimmed },
  };
}
