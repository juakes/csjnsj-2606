import { useGo } from "../../hooks/useGo";
export function ActiveFilterChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[#85B7EB] bg-[#E6F1FB] px-2.5 py-0.5 text-[11px] font-medium text-[#0C447C]">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="10"
        height="10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#185FA5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="shrink-0"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
        <path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z" />
      </svg>
      <span>{label}</span>
      <button
        type="button"
        onClick={onRemove}
        className="ml-0.5 text-[13px] leading-none text-[#185FA5] hover:text-[#0C447C]"
        aria-label="Quitar filtro"
      >
        ×
      </button>
    </span>
  );
}

export default function SumariosPageHeader({ rows, voice = null, falloFiltro = null }) {
  const go = useGo();
  const hayFiltros = voice || falloFiltro;

  return (
    <div className="mt-4 mb-1 flex flex-wrap items-center gap-2">
      <span className="rounded bg-[#0072bb] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
        Sumarios
      </span>

      <span className="text-[14px] font-semibold text-[#333]">
        Resultados de búsqueda
      </span>

      <span className="text-[12px] text-[#999]">
        — {rows.length} resultado{rows.length !== 1 ? "s" : ""}
      </span>

      {hayFiltros && (
        <>
          <span className="text-[#ddd]">|</span>
          {voice && (
            <ActiveFilterChip
              label={voice}
              onRemove={() => go("sumarios")}
            />
          )}
          {falloFiltro && (
            <ActiveFilterChip
              label={falloFiltro.cita}
              onRemove={() => go("sumarios")}
            />
          )}
          <button
            type="button"
            onClick={() => go("sumarios")}
            className="text-[11px] text-[#aaa] underline underline-offset-2 hover:text-[#555]"
          >
            Limpiar todo
          </button>
        </>
      )}
    </div>
  );
}
