import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { useGo } from "../hooks/useGo";

import Page from "../components/Page";
import BackButton from "../components/fallo/BackButton";
import FalloHeader from "../components/fallo/FalloHeader";
import FalloTextView, { ResenaView } from "../components/fallo/FalloTextView";
import InlinePdfPreview from "../components/fallo/InlinePdfPreview";
import SumariosTab from "../components/fallo/SumariosTab";
import AnalysisSidebar from "../components/fallo/AnalysisSidebar";
import PublicacionesRelacionadas from "../components/PublicacionesRelacionadas";
import { buscarPublicaciones } from "../data/publicaciones";

import {
  fallos,
  votosPorFallo,
  vocesPorFallo,
  ANALYSIS_PANELS,
} from "../data/fallos";

import {
  getFallo,
  getPanelContent,
  smoothScrollTo,
} from "../utils/helpers";

export default function Fallo() {
  const go = useGo();
  // 1. Intentá leer el id desde la URL  →  /fallo/schiffrin
  const { id: paramId } = useParams();

  // 2. Si no hay param, buscá en el state del historial  →  go("fallo", { id: "schiffrin" })
  const location = useLocation();
  const stateId = location.state?.id;
  const linkedFallo = location.state?.linkedFallo;
  const statePanel = location.state?.panel;

  // 3. Fallback al default original
  const id = paramId || stateId || "calabro";

  const initialPanel = statePanel || null;

  const storedItem = fallos.find((f) => f.id === id);
  const item = storedItem || linkedFallo || getFallo(id);
  const initialView = ["web", "resena", "pdf", "sumarios"].includes(statePanel) ? statePanel : "web";
  const [falloView, setFalloView] = useState(initialView);
  const [open, setOpen] = useState({});

  useEffect(() => {
    if (!initialPanel) return;
  
    setOpen((o) => ({
      ...o,
      [initialPanel]: true,
    }));
  
    const timeout = setTimeout(() => {
      const el = document.getElementById(`panel-${initialPanel}`);
      if (!el) return;
  
      const headerOffset = 88;
  
      const top =
        el.getBoundingClientRect().top +
        window.scrollY -
        headerOffset;
  
      smoothScrollTo(Math.max(top, 0), 1100);
  
      document
        .querySelectorAll(".analysis-panel-active")
        .forEach((n) => {
          n.classList.remove(
            "analysis-panel-active",
            "ring-2",
            "ring-sky-300",
            "bg-sky-50",
            "shadow-md"
          );
        });
  
      el.classList.add(
        "analysis-panel-active",
        "ring-2",
        "ring-sky-300",
        "bg-sky-50",
        "shadow-md"
      );
    }, 220);
  
    return () => clearTimeout(timeout);
  }, [initialPanel]);
  const attrs = ANALYSIS_PANELS.map((title) => [title, ""]);
  const panelContent = getPanelContent(item.id);

  // Publicaciones relacionadas: buscar por voces del fallo (términos limpios)
  const vocesQuery = (item.voces || []).join(" ") || item.materia || "";
  const publicaciones = buscarPublicaciones(vocesQuery, { maxNotas: 3, maxSupl: 3 });

  return (
    <Page
      breadcrumb={{
        trail: [
          { label: "Decisiones", route: "home" },
          { label: "Sentencias", route: "home" },
          { label: "Fallos", route: "fallos" },
        ],
        current: { label: item.cita },
      }}
    >
      <BackButton>Volver</BackButton>
      <FalloHeader
        item={item}
        falloView={falloView}
        setFalloView={setFalloView}
      />
      <main className="grid gap-9 lg:grid-cols-[2fr_1fr]">
        <article className="rounded-b-xl rounded-tr-xl border border-[#ddd] bg-white overflow-hidden">
          <div className="p-7 md:p-9">
            {falloView === "pdf" ? (
              <InlinePdfPreview item={item} />
            ) : falloView === "resena" ? (
              <ResenaView item={item} />
            ) : falloView === "sumarios" ? (
              <SumariosTab item={item} />
            ) : (
              <FalloTextView item={item} />
            )}
          </div>
        </article>
        <AnalysisSidebar
          attrs={attrs}
          item={item}
          open={open}
          setOpen={setOpen}
          votosPorFallo={votosPorFallo}
          vocesPorFallo={vocesPorFallo}
          panelContent={panelContent}
          falloView={falloView}
          publicaciones={publicaciones}
        />
      </main>
    </Page>
  );
}
