import { useGo } from "../../hooks/useGo";
import SumarioCard from "./SumarioCard";

export default function SumariosGrid({
  rows,
  falloId,
  falloFiltro,
  vocesPorFallo,
  openFallo,
  selectionMode,
  selectedSumarios = [],
  toggleSelectedSumario,
}) {
  const go = useGo();

  return (
    <div className="grid gap-4">
      {rows.map((item, idx) => (
        <SumarioCard
          key={item.id || idx}
          item={item}
          index={idx}
          falloId={falloId}
          falloFiltro={falloFiltro}
          vocesPorFallo={vocesPorFallo}
          openFallo={openFallo}
          selectionMode={selectionMode}
          selected={selectedSumarios.includes(item.id || `sumario-${idx}`)}
          onToggleSelected={() => toggleSelectedSumario?.(item.id || `sumario-${idx}`)}
        />
      ))}
    </div>
  );
}
