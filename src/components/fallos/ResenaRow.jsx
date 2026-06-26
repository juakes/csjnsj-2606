import { useGo } from "../../hooks/useGo";
import VozChip from "../VozChip";
import MateriaChip from "../MateriaChip";

const MATERIA_COLORS = {
  Administrativo: "bg-[#E6F1FB] text-[#0C447C]",
  Civil:          "bg-[#EEEDFE] text-[#3C3489]",
  Penal:          "bg-[#FCEBEB] text-[#791F1F]",
  Previsional:    "bg-[#EAF3DE] text-[#27500A]",
  Tributario:     "bg-[#FAEEDA] text-[#633806]",
  Laboral:        "bg-[#E1F5EE] text-[#085041]",
  Constitucional: "bg-[#EAF3DE] text-[#27500A]",
  Ambiental:      "bg-[#EEEDFE] text-[#3C3489]",
  Salud:          "bg-[#E1F5EE] text-[#085041]",
  Competencia:    "bg-[#FAEEDA] text-[#633806]",
  Consumidor:     "bg-[#FCEBEB] text-[#791F1F]",
};

export default function ResenaRow({ row }) {
  const go = useGo();
  const matCls = MATERIA_COLORS[row.materia] || "bg-[#f0f0f0] text-[#444]";

  function openFallo() {
    go("fallo", { id: row.id, panel: "resena" });
  }

  return (
    <article
      className="group px-5 py-5 transition hover:bg-[#fafcff] cursor-pointer"
      onClick={openFallo}
    >
      {/* Eyebrow */}
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] ${matCls}`}>
          {row.materia}
        </span>
        <span className="text-[#ccc]">·</span>
        <span className="text-[11px] text-[#999]">{row.fecha}</span>
      </div>

      {/* Título de la reseña — protagonista */}
      <h3 className="text-[15px] font-medium leading-snug text-[#111] group-hover:text-[#185FA5] transition-colors mb-2">
        {row.resena.titulo}
      </h3>

      {/* Bajada truncada */}
      {row.resena.texto && (
        <p className="text-[13px] leading-6 text-[#666] mb-3 line-clamp-2">
          {row.resena.texto}
        </p>
      )}

      {/* Causa como link al fallo */}
      <div className="mb-3">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); go("fallo", { id: row.id }); }}
          className="text-[12px] text-[#aaa] hover:text-[#185FA5] hover:underline text-left leading-5 transition-colors"
        >
          {row.causa}
        </button>
      </div>

      {/* Footer: voces + link */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {(row.voces || []).slice(0, 3).map((v) => (
            <VozChip
              key={v}
              onClick={(e) => { e.stopPropagation(); go("sumarios", { voice: v }); }}
            >
              {v}
            </VozChip>
          ))}
        </div>
        <button
          type="button"
          onClick={openFallo}
          className="shrink-0 text-[12px] font-medium text-[#185FA5] hover:underline"
        >
          Ver reseña →
        </button>
      </div>
    </article>
  );
}
