import { useGo } from "../../hooks/useGo";

export default function FallosPageHeader({ rows, params = {}, onClear }) {
  const go = useGo();

  const hayFiltros = params.query || params.materia || params.voz || params.fecha || params.norma ||
    params.cita || params.estado || params.secretaria || params.soloConResena || params.acuerdoFecha;

  function removeParam(key) {
    // Navega a /fallos con todos los params menos el removido
    const next = { ...params };
    delete next[key];
    go("fallos", next);
  }

  function FiltroChip({ label, paramKey }) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#85B7EB] bg-[#E6F1FB] px-2.5 py-0.5 text-[11px] font-medium text-[#0C447C]">
        {label}
        <button
          type="button"
          onClick={() => removeParam(paramKey)}
          className="text-[#185FA5] hover:text-[#0C447C]"
          aria-label={`Quitar filtro ${label}`}
        >
          ×
        </button>
      </span>
    );
  }

  return (
    <div className="mb-4 mt-4 flex flex-wrap items-center gap-2 border-b border-[#e5e5e5] pb-3">
      <span className="rounded bg-[#0072bb] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
        Fallos
      </span>
      <span className="text-[15px] font-semibold text-[#0072bb]">
        Resultados de búsqueda
      </span>

      {hayFiltros && (
        <div className="ml-1 flex flex-wrap items-center gap-1.5">
          {params.query      && <FiltroChip label={`Búsqueda: ${params.query}`} paramKey="query" />}
          {params.materia    && <FiltroChip label={params.materia}             paramKey="materia" />}
          {params.voz        && <FiltroChip label={params.voz}                 paramKey="voz" />}
          {params.fecha      && <FiltroChip label={`Acuerdo ${params.fecha}`}  paramKey="fecha" />}
          {params.norma      && <FiltroChip label={params.norma}               paramKey="norma" />}
          {params.cita       && <FiltroChip label={params.cita}                paramKey="cita" />}
          {params.estado     && <FiltroChip label={params.estado}              paramKey="estado" />}
          {params.secretaria && <FiltroChip label={params.secretaria}          paramKey="secretaria" />}
          {params.soloConResena && <FiltroChip label="Tiene reseña"            paramKey="soloConResena" />}
          {params.acuerdoFecha  && <FiltroChip label={`Acuerdo ${params.acuerdoFecha}`} paramKey="acuerdoFecha" />}
          <button
            type="button"
            onClick={onClear || (() => go("fallos"))}
            className="text-[11px] text-[#888] underline underline-offset-2 hover:text-[#555]"
          >
            Limpiar todo
          </button>
        </div>
      )}
    </div>
  );
}
