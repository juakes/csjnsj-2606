import { useNavigate } from "react-router-dom";

/** @typedef {import("../types/domain").GoFn} GoFn */
/** @typedef {import("../types/domain").FallosFilterParams} FallosFilterParams */

/**
 * Hook de navegación centralizado.
 *
 * Para rutas con filtros (/fallos, /sumarios), los parámetros se pasan
 * como query params en la URL para que sean compartibles y sobrevivan al F5.
 *
 * Para rutas de detalle (/fallo/:id), se sigue usando state de historial
 * ya que no necesitan ser shareable (el ID ya está en la URL).
 *
 * Uso:
 *   go("fallos", { materia: "Penal", estado: "Revoca" })
 *   → /fallos?materia=Penal&estado=Revoca
 *
 *   go("fallo/schiffrin")
 *   → /fallo/schiffrin
 *
 *   go("fallo", { id: "schiffrin", panel: "Votos" })
 *   → /fallo con state { id, panel }
 */

// Rutas que usan query params en lugar de state
const QUERY_PARAM_ROUTES = ["fallos", "sumarios", "search"];

export function useGo() {
  const navigate = useNavigate();

  return function go(route, stateOrParams = {}) {
    window.scrollTo({ top: 0, behavior: "smooth" });

    const baseRoute = route.split("/")[0];

    if (QUERY_PARAM_ROUTES.includes(baseRoute) && Object.keys(stateOrParams).length > 0) {
      // Construye query string filtrando valores falsy
      const qs = new URLSearchParams();
      for (const [k, v] of Object.entries(stateOrParams)) {
        if (v !== null && v !== undefined && v !== "" && v !== false) {
          // Ignorar keys de control interno que no van a la URL
          if (k === "forceReplaceFilters") continue;
          qs.set(k, String(v));
        }
      }
      const search = qs.toString();
      navigate("/" + route + (search ? "?" + search : ""), { replace: stateOrParams.forceReplaceFilters });
    } else {
      // Rutas de detalle o sin parámetros: state de historial
      navigate("/" + route, { state: stateOrParams });
    }
  };
}
