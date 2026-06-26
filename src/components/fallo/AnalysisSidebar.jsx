import AnalysisPanel, { hasAnalysisPanelContent } from "./AnalysisPanel";
import PublicacionesRelacionadas from "../PublicacionesRelacionadas";
import { useGo } from "../../hooks/useGo";

export default function AnalysisSidebar({ attrs, item, open, setOpen, votosPorFallo, vocesPorFallo, panelContent, falloView, publicaciones }) {
  const go = useGo();
  const visibleAttrs = attrs.filter(([title, text]) =>
    hasAnalysisPanelContent({ title, text, item, votosPorFallo, vocesPorFallo, panelContent })
  );

  if (!visibleAttrs.length) return null;

  return (
    <aside className="space-y-4 self-start lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
      <div className="rounded-xl border border-[#e0e0e0] bg-white overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-[#eeeeee] bg-[#f8fafc]">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#888]">
            Análisis documental
          </h2>
        </div>
        <div className="divide-y divide-[#f0f0f0]">
          {visibleAttrs.map(([title, text]) => (
            <AnalysisPanel
              key={title}
              title={title}
              text={text}
              item={item}
              open={open}
              setOpen={setOpen}
              votosPorFallo={votosPorFallo}
              vocesPorFallo={vocesPorFallo}
              panelContent={panelContent}
              falloView={falloView}
            />
          ))}
        </div>
      </div>
      {publicaciones && (
        <PublicacionesRelacionadas
          notas={publicaciones.notas}
          suplementos={publicaciones.suplementos}
        />
      )}
    </aside>
  );
}
