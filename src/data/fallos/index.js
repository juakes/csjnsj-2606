import fallo0001 from './fallo-0001';
import fallo0002 from './fallo-0002';
import fallo0003 from './fallo-0003';
import fallo0004 from './fallo-0004';
import fallo0005 from './fallo-0005';
import fallo0006 from './fallo-0006';
import fallo0007 from './fallo-0007';
import fallo0008 from './fallo-0008';
import fallo0009 from './fallo-0009';
import fallo0010 from './fallo-0010';
import fallo0011 from './fallo-0011';
import fallo0012 from './fallo-0012';
import fallo0013 from './fallo-0013';
import fallo0014 from './fallo-0014';
import fallo0015 from './fallo-0015';
import fallo0016 from './fallo-0016';
import fallo0017 from './fallo-0017';
import fallo0018 from './fallo-0018';
import fallo0019 from './fallo-0019';
import fallo0020 from './fallo-0020';
import fallo0021 from './fallo-0021';
import fallo0022 from './fallo-0022';
import fallo0023 from './fallo-0023';
import fallo0024 from './fallo-0024';
import fallo0025 from './fallo-0025';
import fallo0026 from './fallo-0026';
import fallo0027 from './fallo-0027';
import fallo0028 from './fallo-0028';
import fallo0029 from './fallo-0029';
import fallo0030 from './fallo-0030';
import fallo0031 from './fallo-0031';
import fallo0032 from './fallo-0032';
import fallo0033 from './fallo-0033';
import fallo0034 from './fallo-0034';
import fallo0035 from './fallo-0035';
import fallo0036 from './fallo-0036';
import fallo0037 from './fallo-0037';
import fallo0038 from './fallo-0038';
import fallo0039 from './fallo-0039';
import fallo0040 from './fallo-0040';
import schiffrin from './schiffrin';
// Acuerdo 14/05/2026
import fallo0041 from './fallo-0041';
import fallo0042 from './fallo-0042';
import fallo0043 from './fallo-0043';
import fallo0044 from './fallo-0044';
import fallo0045 from './fallo-0045';
import fallo0046 from './fallo-0046';
import fallo0047 from './fallo-0047';
import fallo0048 from './fallo-0048';

export const fallos = [fallo0001, fallo0002, fallo0003, fallo0004, fallo0005, fallo0006, fallo0007, fallo0008, fallo0009, fallo0010, fallo0011, fallo0012, fallo0013, fallo0014, fallo0015, fallo0016, fallo0017, fallo0018, fallo0019, fallo0020, fallo0021, fallo0022, fallo0023, fallo0024, fallo0025, fallo0026, fallo0027, fallo0028, fallo0029, fallo0030, fallo0031, fallo0032, fallo0033, fallo0034, fallo0035, fallo0036, fallo0037, fallo0038, fallo0039, fallo0040, schiffrin, fallo0041, fallo0042, fallo0043, fallo0044, fallo0045, fallo0046, fallo0047, fallo0048];

export const votosPorFallo = Object.fromEntries(
  fallos.map((fallo) => [fallo.id, (fallo.votos || []).flatMap((voto) => voto.ministros || [])])
);

export const vocesPorFallo = Object.fromEntries(
  fallos.map((fallo) => [fallo.id, fallo.voces || []])
);

export const sumariosPorFallo = Object.fromEntries(
  fallos.map((fallo) => [fallo.id, fallo.sumarios || []])
);


export const panelContentByFallo = Object.fromEntries(
  fallos.map((fallo) => [
    fallo.id,
    {
      fallosCitados: (fallo.fallosCitados || []).map((item) =>
        typeof item === "string" ? item : item.cita || item.autos || item.titulo
      ).filter(Boolean),
      normas: (fallo.normasConsideradas || fallo.normas || []).map((item) =>
        typeof item === "string" ? item : item.titulo || item.nombre || item
      ).filter(Boolean),
      masInformacion: (fallo.masInformacion || []).map((item) =>
        typeof item === "string" ? item : item.titulo || item.label
      ).filter(Boolean),
      apertura: (fallo.aperturaInstancia || fallo.apertura || []).map((item) =>
        typeof item === "string" ? item : item.titulo || item.label
      ).filter(Boolean),
    },
  ])
);

/**
 * Busca un fallo por expediente o cita exacta (normalizado).
 * Retorna el fallo si hay match único, null si no hay o hay más de uno.
 */
function normalizeId(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[\s:.-]/g, "")
    .trim();
}

export function lookupFalloExacto(query, tipo) {
  if (!query || !tipo) return null;
  const q = normalizeId(query);

  const matches = fallos.filter((f) => {
    if (tipo === "expediente") {
      return normalizeId(f.expediente) === q;
    }
    if (tipo === "cita") {
      // Normaliza "Fallos: 350:107", "350:107", "Fallos 350:107" → mismo resultado
      const clean = q.replace(/fallos/g, "");
      return normalizeId(f.cita).replace(/fallos/g, "") === clean;
    }
    return false;
  });

  return matches.length === 1 ? matches[0] : null;
}

export const ANALYSIS_PANELS = [
  'Votos',
  'Voces jurídicas',
  'Dictamen',
  'Citan a este fallo',
  'Fallos citados',
  'Artículos en biblioteca',
  'Normas consideradas',
  'Apertura de instancia',
  'Más información',
];

export default fallos;
