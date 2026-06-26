import { useState } from "react";

import { useGo } from "../../hooks/useGo";
import { buildSumarioKey } from "../../hooks/useFavorites";
import FavoriteButton from "../FavoriteButton";
import VozChip from "../VozChip";

const PANELS = [
  "Votos",
  "Reseña",
  "Fallos citados",
  "Normas consideradas",
  "Más información",
];

function openAnalysisPanel(go, falloId, panel) {
  go("fallo", {
    id: falloId,
    panel,
  });
}

function MetaItem({ children }) {
  if (!children) return null;
  return <span className="text-[12px] leading-5 text-[#777]">{children}</span>;
}

function FalloLink({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-left text-[13px] font-normal leading-5 text-[#0072bb] transition hover:underline"
    >
      {children}
    </button>
  );
}

export default function SumarioCard({
  item,
  index,
  falloId,
  falloFiltro,
  vocesPorFallo,
  openFallo,
  selectionMode,
  selected,
  onToggleSelected,
}) {
  const go = useGo();

  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [showAllVoces, setShowAllVoces] = useState(false);

  const isSumarioDeFallo = Boolean(falloId);
  const targetFallo = isSumarioDeFallo ? falloFiltro : item;
  const voces = isSumarioDeFallo ? vocesPorFallo[falloId] || [] : item.voces || [];
  const texto = isSumarioDeFallo ? item.texto : item.resumen;

  const vocesVisibles = showAllVoces ? voces : voces.slice(0, 3);
  const vocesOcultas = Math.max(voces.length - 3, 0);

  return (
    <article
      key={item.id || index}
      className={`group rounded-2xl border bg-white shadow-sm transition duration-200 hover:border-[#cfe2f3] hover:shadow-[0_8px_24px_rgba(15,23,42,0.05)] ${
        selected ? "border-[#8fc4ea] bg-[#f8fcff]" : "border-[#e3e7ec]"
      }`}
    >
      <div className="p-5 md:p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {vocesVisibles.map((v) => (
              <VozChip
                key={v}
                onClick={() =>
                  go("sumarios", {
                    voice: v,
                    ...(isSumarioDeFallo ? { fallo: falloId } : {}),
                  })
                }
              >
                {v}
              </VozChip>
            ))}

            {vocesOcultas > 0 && (
              <button
                type="button"
                onClick={() => setShowAllVoces((value) => !value)}
                className="rounded-full border border-[#e2e8f0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#667085] transition hover:border-[#cbd5e1] hover:text-[#334155]"
                aria-expanded={showAllVoces}
              >
                {showAllVoces ? "Ver menos" : `+${vocesOcultas}`}
              </button>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {/*
              Si estamos viendo sumarios de un fallo específico, guardamos
              el sumario individual; si la lista mezcla fallos completos
              (modo "sumarios en general"), guardamos el fallo.
            */}
            {isSumarioDeFallo ? (
              <FavoriteButton
                kind="sumario"
                id={buildSumarioKey(falloId, item.id || `s-${index}`)}
              />
            ) : (
              <FavoriteButton kind="fallo" id={targetFallo.id} />
            )}
            {selectionMode && (
              <label className="flex cursor-pointer items-center gap-2 text-[12px] text-[#777]">
                <input
                  type="checkbox"
                  checked={Boolean(selected)}
                  onChange={onToggleSelected}
                  className="h-4 w-4 rounded border-[#cfd8e3] accent-[#0072bb] focus:ring-[#0072bb]/20"
                  aria-label="Seleccionar sumario"
                />
                seleccionar
              </label>
            )}
          </div>
        </div>

        <p className="text-[15px] leading-8 text-[#2f3640]">
          {texto}

          {isSumarioDeFallo && (
            <button
              type="button"
              onClick={() =>
                go("fallo", {
                  id: falloId,
                  anchor: item.ctx,
                })
              }
              className="ml-2 text-[13px] text-[#00a651] hover:underline"
            >
              [Ver el contexto]
            </button>
          )}
        </p>

        <div className="mt-5 flex flex-col gap-3 border-t border-[#f0f2f4] pt-4 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <div className="mb-2">
              <FalloLink onClick={() => openFallo(targetFallo.id)}>
                {targetFallo?.causa}
              </FalloLink>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <MetaItem>{targetFallo?.expediente}</MetaItem>
              <MetaItem>{targetFallo?.fecha}</MetaItem>
              <MetaItem>{targetFallo?.cita}</MetaItem>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAnalysisOpen((value) => !value)}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#d8e7f5] bg-white px-3 py-1.5 text-[12px] font-medium text-[#185fa5] transition hover:border-[#9fc5ea] hover:bg-[#f7fbff] md:self-auto"
          >
            Análisis documental
            <span className="text-[13px] leading-none">
              {analysisOpen ? "−" : "+"}
            </span>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-[#f0f2f4] bg-white transition-all duration-300 ${
          analysisOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-wrap gap-2 px-5 py-4 md:px-6">
          {PANELS.map((panel) => (
            <button
              key={panel}
              type="button"
              onClick={() => openAnalysisPanel(go, targetFallo.id, panel)}
              className="rounded-md border border-[#e1e7ee] bg-[#fafafa] px-2.5 py-1 text-[12px] text-[#555] transition hover:border-[#b8d5ef] hover:bg-[#f7fbff] hover:text-[#0072bb]"
            >
              {panel}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}