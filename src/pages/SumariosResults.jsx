import { useMemo, useState } from "react";

import { useGo } from "../hooks/useGo";
import { useSumariosParams } from "../hooks/useFilterParams";
import Page from "../components/Page";
import SumariosPageHeader from "../components/sumarios/SumariosPageHeader";
import FiltrosSumarios from "../components/sumarios/FiltrosSumarios";
import SumariosGrid from "../components/sumarios/SumariosGrid";

import {
  fallos,
  sumariosPorFallo,
  vocesPorFallo,
} from "../data/fallos";

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function matches(value, query) {
  if (!query) return true;
  return normalizeText(value).includes(normalizeText(query));
}

function getRows({ falloId, voice, textoLibre, autos }) {
  if (falloId && sumariosPorFallo[falloId]) {
    const fallo = fallos.find((f) => f.id === falloId);
    return sumariosPorFallo[falloId]
      .map((sumario) => ({
        ...sumario,
        fallo,
      }))
      .filter((sumario) => {
        const hayVoz =
          !voice ||
          matches(sumario.titulo, voice) ||
          matches(sumario.texto, voice) ||
          (fallo?.voces || []).some((v) => matches(v, voice));

        const hayTexto =
          !textoLibre ||
          matches(sumario.titulo, textoLibre) ||
          matches(sumario.texto, textoLibre);

        return hayVoz && hayTexto;
      });
  }

  return fallos
    .filter((fallo) => {
      const hayVoz =
        !voice ||
        (fallo.voces || []).some((v) => matches(v, voice)) ||
        (fallo.sumarios || []).some(
          (sumario) =>
            matches(sumario.titulo, voice) ||
            matches(sumario.texto, voice)
        );

      const hayTexto =
        !textoLibre ||
        matches(fallo.causa, textoLibre) ||
        matches(fallo.titulo, textoLibre) ||
        matches(fallo.resumen, textoLibre) ||
        (fallo.sumarios || []).some(
          (sumario) =>
            matches(sumario.titulo, textoLibre) ||
            matches(sumario.texto, textoLibre)
        );

      const hayAutos = !autos || matches(fallo.causa, autos);

      return hayVoz && hayTexto && hayAutos;
    })
    .slice(0, 8);
}

export default function SumariosResults() {
  const go = useGo();
  const { params } = useSumariosParams();

  const voice      = params.voice      || null;
  const textoLibre = params.textoLibre || "";
  const autos      = params.autos      || "";
  const falloId    = params.fallo      || null;

  const falloFiltro = falloId
    ? fallos.find((f) => f.id === falloId)
    : null;

  const rows = useMemo(
    () => getRows({ falloId, voice, textoLibre, autos }),
    [falloId, voice, textoLibre, autos]
  );

  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedSumarios, setSelectedSumarios] = useState([]);

  function toggleSelectedSumario(id) {
    setSelectedSumarios((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function openFallo(id) {
    go("fallo", { id });
  }

  return (
    <Page
      breadcrumb={{
        trail: [
          { label: "Decisiones", route: "home" },
          { label: "Sentencias", route: "home" },
        ],
        current: { label: "Sumarios" },
      }}
    >
      <SumariosPageHeader rows={rows} voice={voice} falloFiltro={falloFiltro} />

      <main className="space-y-5">
        <FiltrosSumarios
          params={params}
          voice={voice}
          selectionMode={selectionMode}
          setSelectionMode={setSelectionMode}
          selectedCount={selectedSumarios.length}
          onPrint={() => window.print()}
        />

        <SumariosGrid
          rows={rows}
          falloId={falloId}
          falloFiltro={falloFiltro}
          vocesPorFallo={vocesPorFallo}
          openFallo={openFallo}
          selectionMode={selectionMode}
          selectedSumarios={selectedSumarios}
          toggleSelectedSumario={toggleSelectedSumario}
        />
      </main>
    </Page>
  );
}
