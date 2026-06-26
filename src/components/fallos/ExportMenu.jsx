/**
 * ExportMenu — botón con dropdown para exportar resultados.
 *
 * Props:
 *   onExportCsv : () => void
 *   onExportPdf : () => void
 *   disabled    : boolean (cuando no hay resultados)
 */
import { useEffect, useRef, useState } from "react";

export default function ExportMenu({ onExportCsv, onExportPdf, disabled }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  // Cierra al hacer click fuera o al apretar Escape.
  useEffect(() => {
    if (!open) return;
    function handleClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  function pick(fn) {
    setOpen(false);
    fn?.();
  }

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        title={disabled ? "No hay resultados para exportar" : "Exportar resultados"}
        className={`inline-flex h-[34px] items-center gap-1.5 rounded-lg border px-3 text-[13px] font-medium transition ${
          disabled
            ? "cursor-not-allowed border-[#e5e7eb] bg-[#f8fafc] text-[#cbd5e1]"
            : "border-[#d9d9d9] bg-white text-[#444] hover:border-[#0072bb] hover:text-[#0072bb]"
        }`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Exportar
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && !disabled && (
        <div
          role="menu"
          className="absolute right-0 z-20 mt-1 w-44 overflow-hidden rounded-lg border border-[#e0e6ee] bg-white shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => pick(onExportCsv)}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] text-[#374151] transition hover:bg-[#f7fbff] hover:text-[#0072bb]"
          >
            <FileIcon />
            Exportar CSV
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => pick(onExportPdf)}
            className="flex w-full items-center gap-2 border-t border-[#f0f2f4] px-3 py-2 text-left text-[13px] text-[#374151] transition hover:bg-[#f7fbff] hover:text-[#0072bb]"
          >
            <FileIcon />
            Exportar PDF
          </button>
        </div>
      )}
    </div>
  );
}

function FileIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}
