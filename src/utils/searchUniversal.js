import { fallos } from "../data/fallos";
import { VOCES } from "../components/home/HomeSearchBoxV2/data";
import { detectQueryType } from "./detectQueryType";

export function normalizeSearch(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function includes(value, query) {
  const q = normalizeSearch(query);
  if (!q) return false;
  return normalizeSearch(value).includes(q);
}

function startsWith(value, query) {
  const q = normalizeSearch(query);
  if (!q) return false;
  return normalizeSearch(value).startsWith(q);
}

function compactText(values) {
  return values.filter(Boolean).join(" · ");
}

function scoreFallo(fallo, query) {
  if (!query) return 0;

  let score = 0;
  const q = normalizeSearch(query);

  const fields = {
    id: fallo.id,
    slug: fallo.slug,
    causa: fallo.causa,
    titulo: fallo.titulo,
    expediente: fallo.expediente,
    cita: fallo.cita,
    materia: fallo.materia,
    estado: fallo.estado,
    resumen: fallo.resumen,
    textoHtml: fallo.textoHtml,
  };

  if (normalizeSearch(fields.id) === q || normalizeSearch(fields.slug) === q) score += 100;
  if (normalizeSearch(fields.cita) === q) score += 95;
  if (normalizeSearch(fields.expediente) === q) score += 90;
  // Para autos: "Calabró c/ Caja de Retiros" → buscar cada parte por separado
  const autosPartes = query.split(/\bc\/|\bs\//i).map((p) => p.trim()).filter((p) => p.length >= 2);
  if (autosPartes.length >= 2) {
    const allMatch = autosPartes.every((parte) => includes(fields.causa, parte));
    if (allMatch) score += 75;
    else if (autosPartes.some((parte) => includes(fields.causa, parte))) score += 30;
  } else if (includes(fields.causa, query)) score += startsWith(fields.causa, query) ? 70 : 55;
  if (autosPartes.length < 2 && !includes(fields.causa, query) && autosPartes.some((p) => includes(fields.causa, p))) score += 25;
  if (includes(fields.titulo, query)) score += startsWith(fields.titulo, query) ? 60 : 45;
  if (includes(fields.expediente, query)) score += 50;
  if (includes(fields.cita, query)) score += 50;
  if (includes(fields.materia, query)) score += 25;
  if (includes(fields.estado, query)) score += 15;
  if (includes(fields.resumen, query)) score += 20;
  if (includes(fields.textoHtml, query)) score += 10;

  if ((fallo.voces || []).some((voz) => normalizeSearch(voz) === q)) score += 45;
  if ((fallo.voces || []).some((voz) => includes(voz, query))) score += 25;
  if ((fallo.sumarios || []).some((sumario) => includes(sumario.titulo, query) || includes(sumario.texto, query))) {
    score += 20;
  }

  return score;
}

function flattenSumarios() {
  return fallos.flatMap((fallo) =>
    (fallo.sumarios || []).map((sumario) => ({
      ...sumario,
      fallo,
      voces: fallo.voces || [],
      searchText: compactText([
        sumario.titulo,
        sumario.texto,
        fallo.causa,
        fallo.titulo,
        fallo.expediente,
        fallo.cita,
        ...(fallo.voces || []),
      ]),
    }))
  );
}

function flattenResenas() {
  return fallos
    .filter((fallo) => fallo.resena)
    .map((fallo) => ({
      id: `resena-${fallo.id}`,
      titulo: fallo.resena?.titulo || fallo.titulo || fallo.causa,
      texto: fallo.resena?.texto || fallo.resumen || "",
      fallo,
      voces: fallo.voces || [],
      searchText: compactText([
        fallo.resena?.titulo,
        fallo.resena?.texto,
        fallo.causa,
        fallo.titulo,
        fallo.expediente,
        fallo.cita,
        fallo.materia,
        ...(fallo.voces || []),
      ]),
    }));
}

function scoreSumario(sumario, query) {
  if (!query) return 0;

  let score = 0;
  const q = normalizeSearch(query);

  if (normalizeSearch(sumario.id) === q) score += 90;
  if (includes(sumario.titulo, query)) score += 55;
  if (includes(sumario.texto, query)) score += 45;
  if ((sumario.voces || []).some((voz) => normalizeSearch(voz) === q)) score += 60;
  if ((sumario.voces || []).some((voz) => includes(voz, query))) score += 35;
  if (includes(sumario.fallo?.causa, query)) score += 18;
  if (includes(sumario.fallo?.expediente, query)) score += 20;
  if (includes(sumario.fallo?.cita, query)) score += 20;

  return score;
}

function scoreResena(resena, query) {
  if (!query) return 0;

  let score = 0;
  const q = normalizeSearch(query);

  if (normalizeSearch(resena.id) === q) score += 90;
  if (includes(resena.titulo, query)) score += startsWith(resena.titulo, query) ? 65 : 55;
  if (includes(resena.texto, query)) score += 45;
  if (includes(resena.fallo?.causa, query)) score += startsWith(resena.fallo?.causa, query) ? 38 : 28;
  if (includes(resena.fallo?.titulo, query)) score += 25;
  if (includes(resena.fallo?.expediente, query)) score += 22;
  if (includes(resena.fallo?.cita, query)) score += 22;
  if (includes(resena.fallo?.materia, query)) score += 18;
  if ((resena.voces || []).some((voz) => normalizeSearch(voz) === q)) score += 40;
  if ((resena.voces || []).some((voz) => includes(voz, query))) score += 24;

  return score;
}

function scoreVoz(voz, query) {
  if (!query) return 0;
  const q = normalizeSearch(query);
  const v = normalizeSearch(voz);
  if (v === q) return 100;
  if (v.startsWith(q)) return 75;
  if (v.includes(q)) return 55;
  return 0;
}

export function searchUniversal(query) {
  const cleanQuery = String(query || "").trim();
  const detected = detectQueryType(cleanQuery);

  if (!cleanQuery) {
    return {
      query: cleanQuery,
      detected: null,
      fallos: [],
      resenas: [],
      sumarios: [],
      voces: [],
      total: 0,
    };
  }

  const fallosResults = fallos
    .map((fallo) => ({ ...fallo, _score: scoreFallo(fallo, cleanQuery) }))
    .filter((fallo) => fallo._score > 0)
    .sort((a, b) => b._score - a._score)
    .slice(0, 12);

  const sumariosResults = flattenSumarios()
    .map((sumario) => ({ ...sumario, _score: scoreSumario(sumario, cleanQuery) }))
    .filter((sumario) => sumario._score > 0)
    .sort((a, b) => b._score - a._score)
    .slice(0, 12);

  const resenasResults = flattenResenas()
    .map((resena) => ({ ...resena, _score: scoreResena(resena, cleanQuery) }))
    .filter((resena) => resena._score > 0)
    .sort((a, b) => b._score - a._score)
    .slice(0, 12);

  const vocesResults = VOCES
    .map((voz) => ({ label: voz, _score: scoreVoz(voz, cleanQuery) }))
    .filter((voz) => voz._score > 0)
    .sort((a, b) => b._score - a._score)
    .slice(0, 10);

  return {
    query: cleanQuery,
    detected,
    fallos: fallosResults,
    resenas: resenasResults,
    sumarios: sumariosResults,
    voces: vocesResults,
    total: fallosResults.length + resenasResults.length + sumariosResults.length + vocesResults.length,
  };
}
