import { useState } from "react";

export default function PublicacionesRelacionadas({ notas, suplementos, collapsible = false }) {
  const [open, setOpen] = useState(false);
  if (!notas.length && !suplementos.length) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#e3e7ec] bg-white shadow-sm">
      <div
        className={`flex items-center justify-between border-b border-[#edf0f3] bg-[#f8fafc] px-5 py-3 ${collapsible ? "cursor-pointer select-none" : ""}`}
        onClick={() => collapsible && setOpen((v) => !v)}
      >
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#667085]">
          Notas y suplementos relacionados
        </h2>
        {collapsible && (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`text-[#9aafbf] transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        )}
      </div>

      {(!collapsible || open) && (
        <div className="p-2.5 space-y-2">
          {notas.map((nota) => (
            <PublicacionRow key={nota.url} tipo="N" titulo={nota.titulo} url={nota.url} tipoColor="nota" />
          ))}
          {suplementos.map((supl) => (
            <PublicacionRow
              key={supl.url}
              tipo="S"
              titulo={supl.titulo}
              subtitulo={supl.categoria !== supl.titulo ? supl.categoria : null}
              url={supl.url}
              tipoColor="supl"
            />
          ))}
        </div>
      )}
    </div>
  );
}

const ICONO_STYLES = {
  nota: { bg: "#e6f1fb", color: "#185fa5" },
  supl: { bg: "#eaf3de", color: "#3b6d11" },
};

function PublicacionRow({ tipo, titulo, subtitulo, url, tipoColor }) {
  const style = ICONO_STYLES[tipoColor];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start gap-2.5 rounded-xl border border-[#edf0f3] px-3 py-3 transition hover:border-[#cfe1f3] hover:bg-[#f7fbff]"
    >
      {/* Cuadrado con inicial */}
      <div
        style={{ background: style.bg, color: style.color, width: 34, height: 34, minWidth: 34 }}
        className="flex items-center justify-center rounded-lg text-[15px] font-semibold"
      >
        {tipo}
      </div>

      {/* Texto */}
      <div className="min-w-0 flex-1">
        {subtitulo && (
          <div className="mb-1 text-[11px] text-[#9aafbf]">{subtitulo}</div>
        )}
        <div className="text-[13px] leading-snug text-[#2f3640]">{titulo}</div>
      </div>

      {/* Ícono PDF — SVG inline en rojo suave */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="#e24b4a" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
        className="mt-0.5 shrink-0"
        aria-label="Abre PDF"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="9" y1="13" x2="15" y2="13"/>
        <line x1="9" y1="17" x2="13" y2="17"/>
      </svg>
    </a>
  );
}
