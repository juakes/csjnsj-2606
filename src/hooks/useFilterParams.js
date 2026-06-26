/**
 * useFallosParams — sincroniza los filtros de FallosResults con la URL.
 *
 * Los filtros viven en ?materia=Penal&estado=Revoca&voz=Competencia...
 * Las URLs son shareable y sobreviven al F5.
 *
 * Uso:
 *   const { params, setParam, clearParams } = useFallosParams();
 *   params.materia  →  string | null
 *   setParam("materia", "Penal")
 *   clearParams()
 */

import { useSearchParams } from "react-router-dom";

const BOOLEAN_PARAMS = ["soloConResena"];

export function useFallosParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  function get(key) {
    const val = searchParams.get(key);
    if (BOOLEAN_PARAMS.includes(key)) return val === "true";
    return val || null;
  }

  function setParam(key, value) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (!value || value === "" || value === false) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
      return next;
    }, { replace: true });
  }

  // Actualiza varios params en una sola escritura a la URL.
  // Evita problemas de batching cuando hay que setear/limpiar varios a la vez
  // (ej. al elegir un año hay que limpiar mes y día).
  function setParams(updates) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(updates).forEach(([key, value]) => {
        if (!value || value === "" || value === false) {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });
      return next;
    }, { replace: true });
  }

  function clearParams() {
    setSearchParams({}, { replace: true });
  }

  const params = {
    materia:      get("materia"),
    voz:          get("voz"),
    fecha:        get("fecha"),
    norma:        get("norma"),
    cita:         get("cita"),
    estado:       get("estado"),
    secretaria:   get("secretaria"),
    sort:         get("sort") || "fecha",
    soloConResena: get("soloConResena"),
    acuerdoFecha: get("acuerdoFecha"),
    acuerdoAnio:  get("acuerdoAnio"),
    acuerdoMes:   get("acuerdoMes"),
    query:        get("query"),
  };

  return { params, setParam, setParams, clearParams, searchParams };
}

/**
 * useSumariosParams — versión para SumariosResults.
 */
export function useSumariosParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  function get(key) {
    return searchParams.get(key) || null;
  }

  function setParam(key, value) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (!value || value === "") {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
      return next;
    }, { replace: true });
  }

  function clearParams() {
    setSearchParams({}, { replace: true });
  }

  const params = {
    voice:      get("voice"),
    fallo:      get("fallo"),
    textoLibre: get("textoLibre"),
    autos:      get("autos"),
    desde:      get("desde"),
    hasta:      get("hasta"),
  };

  return { params, setParam, clearParams };
}
