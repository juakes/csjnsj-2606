/**
 * Tokens de diseño del sistema.
 * Fuente única de verdad para colores, tipografía y estilos recurrentes.
 *
 * Uso en JSX:   className={tokens.chip.base}
 * Uso en JS:    tokens.color.brand
 */

export const color = {
  brand:      "#0072bb",
  brandDark:  "#005a96",
  brandLight: "#e6f1fb",
  text: {
    primary:   "#111",
    secondary: "#555",
    muted:     "#888",
    hint:      "#bbb",
  },
  border: {
    base:  "#e0e0e0",
    light: "#eeeeee",
    brand: "#cfe1f3",
  },
  bg: {
    page:    "#ffffff",
    surface: "#f6f8fb",
    subtle:  "#fafafa",
  },
};

/** Clases Tailwind reutilizables — evitan repetir strings largos en cada componente */
export const cls = {
  // Links de texto
  link: "text-[#0072bb] hover:underline transition-colors",

  // Chip base (filtros, voces, materias)
  chip: "inline-flex items-center rounded-md border border-[#d9d9d9] bg-[#fafafa] px-2.5 py-1 text-[12px] text-[#555] transition-colors hover:border-[#0072bb] hover:bg-[#f0f8ff] cursor-pointer",

  // Botón primario
  btnPrimary: "inline-flex items-center justify-center rounded-lg bg-[#0072bb] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#005a96] active:scale-[0.98]",

  // Botón secundario / outline
  btnSecondary: "inline-flex items-center justify-center rounded-lg border border-[#d9d9d9] bg-white px-4 py-2 text-[13px] font-medium text-[#444] transition hover:border-[#0072bb] hover:text-[#0072bb]",

  // Card contenedor
  card: "rounded-xl border border-[#e0e0e0] bg-white",

  // Input de formulario
  input: "h-10 w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px] text-[#333] outline-none transition focus:border-[#0072bb] focus:ring-2 focus:ring-[#0072bb]/10",

  // Select de formulario
  select: "h-10 w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px] text-[#444] outline-none transition focus:border-[#0072bb]",

  // Eyebrow label (texto chico gris en mayúsculas)
  eyebrow: "text-[11px] font-semibold uppercase tracking-[0.07em] text-[#aaa]",

  // Badge de estado (base — combinás con el color semántico)
  badge: "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.04em]",
};

/** Estilos semánticos de estado para los fallos */
export const estadoStyle = {
  Confirma:             "bg-emerald-50 text-emerald-700 border-emerald-200",
  Revoca:               "bg-rose-50 text-rose-700 border-rose-200",
  Inadmisible:          "bg-slate-100 text-slate-600 border-slate-200",
  Remisión:             "bg-amber-50 text-amber-700 border-amber-200",
  Competencia:          "bg-purple-50 text-purple-700 border-purple-200",
  "Concede parcialmente": "bg-sky-50 text-sky-700 border-sky-200",
};

export const estadoStyleDefault = "bg-slate-100 text-slate-600 border-slate-200";
