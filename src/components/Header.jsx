import { useGo } from "../hooks/useGo";
const MENU = [
  ["Institucional", "home"],
  ["Decisiones", "fallos"],
  ["Transparencia", "coleccion-fallos"],
  ["Servicios", "recurso-extraordinario"],
  ["Novedades", "notas"],
];

const MAX_WIDTH = "max-w-6xl";

/**
 * Header compartido de la aplicación.
 *
 * @param {function} go           - Función de navegación.
 * @param {Array}    extraLinks   - Links secundarios opcionales: [["Label", "route"], ...]
 *                                  Se muestran en la topbar superior (solo desktop).
 */
export default function Header({ extraLinks = [] }) {
  const go = useGo();
  return (
    <header className="bg-white">
      {/* Topbar secundaria (solo si hay extraLinks) */}
      {extraLinks.length > 0 && (
        <div className={`mx-auto ${MAX_WIDTH} px-6`}>
          <ul className="hidden items-center justify-end gap-5 border-b border-[#d9d9d9] py-2 text-[13px] text-[#555] lg:flex">
            {extraLinks.map(([label, route]) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => go(route)}
                  className="hover:text-[#0072bb] transition-colors"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Logo */}
      <div className={`mx-auto ${MAX_WIDTH} px-6`}>
        <div className="flex flex-col gap-4 py-3 lg:flex-row lg:items-center lg:justify-between">
          <button type="button" onClick={() => go("home")} className="text-left">
            <img
              className="h-auto max-w-full"
              src="https://www.csjn.gov.ar/imagenes/logo_CSJN_top5.png"
              alt="Logo CSJN"
            />
          </button>
        </div>
      </div>

      {/* Barra de navegación principal */}
      <div className="bg-[#0072bb]">
        <div className={`mx-auto ${MAX_WIDTH} px-6`}>
          <nav
            aria-label="Navegación principal"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 py-3 text-[13px] uppercase tracking-[0.02em] text-white"
          >
            {MENU.map(([item, route]) => (
              <button
                type="button"
                key={item}
                onClick={() => go(route)}
                className="font-semibold hover:opacity-85"
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
