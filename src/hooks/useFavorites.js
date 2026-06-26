/**
 * useFavorites — sistema de favoritos local persistido en localStorage.
 *
 * Permite marcar como favoritos tres tipos de elementos del prototipo:
 *   - "fallo"    → id del fallo
 *   - "sumario"  → falloId + sumarioId compuestos como `${falloId}::${sumarioId}`
 *   - "voz"      → label normalizado de la voz jurídica
 *
 * Los favoritos viven bajo una sola clave (`csjn:favorites:v1`) como objeto:
 *   { fallo: ["fallo-0001", ...],
 *     sumario: ["fallo-0001::s1", ...],
 *     voz:    ["IVA", "Competencia", ...] }
 *
 * Para mantener sincronizados todos los componentes que muestran el estado
 * (estrellas en filas + sección "Mis guardados" del Home + páginas de
 * resultados) se emite un CustomEvent("favorites:changed") en cada escritura
 * y todos los hooks suscritos releen el storage. Esto evita pasar callbacks
 * por todo el árbol o introducir un Context provider para algo tan acotado.
 *
 * API:
 *   const { favorites, isFavorite, toggle, add, remove, count, clearKind }
 *     = useFavorites();
 *
 *   isFavorite("fallo", "fallo-0001")          → boolean
 *   toggle("voz", "Competencia")                → boolean (nuevo estado)
 *   count("fallo")                              → number
 *   clearKind("sumario")                        → vacía solo esa categoría
 */
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "csjn:favorites:v1";
const EVENT_NAME = "favorites:changed";

const EMPTY = { fallo: [], sumario: [], voz: [] };

function readStorage() {
  if (typeof window === "undefined") return { ...EMPTY };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw);
    return {
      fallo: Array.isArray(parsed.fallo) ? parsed.fallo : [],
      sumario: Array.isArray(parsed.sumario) ? parsed.sumario : [],
      voz: Array.isArray(parsed.voz) ? parsed.voz : [],
    };
  } catch {
    // Si el JSON está corrupto, lo reseteamos en lugar de propagar el error.
    return { ...EMPTY };
  }
}

function writeStorage(next) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    // Notifica a otros hooks montados en la misma pestaña.
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  } catch {
    // Quota llena u otro fallo: el favorito se queda solo en memoria local.
  }
}

export function buildSumarioKey(falloId, sumarioId) {
  return `${falloId}::${sumarioId}`;
}

export function parseSumarioKey(key) {
  const idx = key.indexOf("::");
  if (idx === -1) return { falloId: null, sumarioId: key };
  return {
    falloId: key.slice(0, idx),
    sumarioId: key.slice(idx + 2),
  };
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(readStorage);

  useEffect(() => {
    function refresh() {
      setFavorites(readStorage());
    }
    // CustomEvent → cambios en la misma pestaña.
    window.addEventListener(EVENT_NAME, refresh);
    // storage event → cambios en otras pestañas/ventanas.
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEY) refresh();
    });
    return () => {
      window.removeEventListener(EVENT_NAME, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const isFavorite = useCallback(
    (kind, id) => {
      const list = favorites[kind] || [];
      return list.includes(id);
    },
    [favorites]
  );

  const add = useCallback((kind, id) => {
    const current = readStorage();
    const list = current[kind] || [];
    if (list.includes(id)) return false;
    const next = { ...current, [kind]: [...list, id] };
    writeStorage(next);
    return true;
  }, []);

  const remove = useCallback((kind, id) => {
    const current = readStorage();
    const list = current[kind] || [];
    if (!list.includes(id)) return false;
    const next = { ...current, [kind]: list.filter((x) => x !== id) };
    writeStorage(next);
    return true;
  }, []);

  const toggle = useCallback(
    (kind, id) => {
      const current = readStorage();
      const list = current[kind] || [];
      const exists = list.includes(id);
      const nextList = exists ? list.filter((x) => x !== id) : [...list, id];
      writeStorage({ ...current, [kind]: nextList });
      return !exists;
    },
    []
  );

  const clearKind = useCallback((kind) => {
    const current = readStorage();
    writeStorage({ ...current, [kind]: [] });
  }, []);

  const count = useCallback(
    (kind) => {
      if (kind) return (favorites[kind] || []).length;
      return (
        (favorites.fallo?.length || 0) +
        (favorites.sumario?.length || 0) +
        (favorites.voz?.length || 0)
      );
    },
    [favorites]
  );

  return { favorites, isFavorite, toggle, add, remove, clearKind, count };
}
