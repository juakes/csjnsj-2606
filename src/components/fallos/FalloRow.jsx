import { useState } from "react";
import Chip from "../Chip";
import VozChip from "../VozChip";
import MateriaChip from "../MateriaChip";
import FavoriteButton from "../FavoriteButton";
import { hasResena } from "../../utils/helpers";
import { useGo } from "../../hooks/useGo";

export default function FalloRow({ row, onOpen, onOpenResena, onSetSort }) {
  const go = useGo();
  const [showAllVoces, setShowAllVoces] = useState(false);
  return (
    <article className="px-4 py-4 transition hover:bg-[#f8fbff]">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onSetSort("fecha")}
          className="text-[12px] font-medium text-[#666] hover:text-[#0072bb] hover:underline"
        >
          {row.fecha}
        </button>
        <span className="text-[#c7c7c7]">·</span>
        <MateriaChip onClick={() => go("fallos", { materia: row.materia })}>
          {row.materia}
        </MateriaChip>
        <div className="ml-auto flex items-center gap-2 text-[12px] text-[#666]">
          <span className="font-normal text-[#555]">Estado:</span>
          <Chip onClick={() => go("fallos", { estado: row.estado })}>
            {row.estado}
          </Chip>
          <FavoriteButton kind="fallo" id={row.id} />
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpen(row.id)}
        className="block text-left text-[15px] font-normal leading-6 text-[#0072bb] hover:underline"
      >
        {row.causa}
      </button>

      <div className="mt-1 text-[12px] text-[#777]">
        {row.expediente}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {(showAllVoces ? (row.voces || []) : (row.voces || []).slice(0, 3)).map((v) => (
          <VozChip key={v} onClick={() => go("sumarios", { voice: v })}>
            {v}
          </VozChip>
        ))}
        {!showAllVoces && (row.voces || []).length > 3 && (
          <button
            type="button"
            onClick={() => setShowAllVoces(true)}
            className="rounded-full border border-[#d9d9d9] bg-white px-2 py-0.5 text-[11px] text-[#888] hover:border-[#0072bb] hover:text-[#0072bb] transition"
          >
            +{row.voces.length - 3}
          </button>
        )}
        {hasResena(row) && (
          <button
            type="button"
            onClick={() => onOpenResena(row.id)}
            className="ml-2 text-[12px] font-semibold text-[#0072bb] hover:underline"
          >
            Ver reseña →
          </button>
        )}
      </div>
    </article>
  );
}
