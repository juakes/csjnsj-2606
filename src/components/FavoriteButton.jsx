/**
 * FavoriteButton — botón con ícono de marcador (bookmark) que alterna el
 * estado de favorito para cualquiera de los tres tipos soportados.
 *
 * Props:
 *   kind        : "fallo" | "sumario" | "voz"
 *   id          : identificador del elemento (para sumarios usar
 *                 buildSumarioKey(falloId, sumarioId))
 *   size        : "sm" | "md"  (default "sm")
 *   label       : texto opcional al lado del ícono (ej. "Guardar")
 *   onChange    : callback opcional (nextState) => void
 *   className   : clases extra
 */
import { useFavorites } from "../hooks/useFavorites";

const SIZES = {
  sm: { box: "h-7 w-7", icon: 14, text: "text-[12px]" },
  md: { box: "h-9 w-9", icon: 16, text: "text-[13px]" },
};

export default function FavoriteButton({
  kind,
  id,
  size = "sm",
  label,
  onChange,
  className = "",
}) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(kind, id);
  const dims = SIZES[size] || SIZES.sm;

  function handleClick(event) {
    event.stopPropagation();
    event.preventDefault();
    const next = toggle(kind, id);
    if (onChange) onChange(next);
  }

  const title = active ? "Quitar de Mis guardados" : "Guardar en Mis guardados";

  if (label) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={active}
        title={title}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${dims.text} font-medium transition ${
          active
            ? "border-[#ffb84d] bg-[#fff8eb] text-[#a35b00] hover:border-[#f5a623] hover:bg-[#fff1d6]"
            : "border-[#e0e6ee] bg-white text-[#5b6675] hover:border-[#0072bb] hover:text-[#0072bb]"
        } ${className}`}
      >
        <BookmarkIcon size={dims.icon} filled={active} />
        <span>{active ? "Guardado" : label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={title}
      aria-pressed={active}
      title={title}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border transition ${dims.box} ${
        active
          ? "border-[#ffb84d] bg-[#fff8eb] text-[#a35b00] hover:border-[#f5a623] hover:bg-[#fff1d6]"
          : "border-[#e3e7ec] bg-white text-[#8a94a6] hover:border-[#0072bb] hover:text-[#0072bb]"
      } ${className}`}
    >
      <BookmarkIcon size={dims.icon} filled={active} />
    </button>
  );
}

function BookmarkIcon({ size = 14, filled = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}
