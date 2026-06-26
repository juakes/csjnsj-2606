import { useMemo } from "react";

import { useGo } from "../hooks/useGo";
import { useFallosParams } from "../hooks/useFilterParams";
import Page from "../components/Page";
import FallosPageHeader from "../components/fallos/FallosPageHeader";
import FiltrosFallos from "../components/fallos/FiltrosFallos";
import FalloRow from "../components/fallos/FalloRow";
import ResenaRow from "../components/fallos/ResenaRow";
import ExportMenu from "../components/fallos/ExportMenu";

import { fallos } from "../data/fallos";
import { materias, estados } from "../data/constants";
import { hasResena } from "../utils/helpers";
import { exportFallosCsv, exportFallosPdf } from "../utils/exportFallos";

function normalizeSearch(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function searchableText(fallo) {
  return normalizeSearch([
    fallo.id,
    fallo.slug,
    fallo.titulo,
    fallo.causa,
    fallo.resumen,
    fallo.expediente,
    fallo.cita,
    fallo.materia,
    fallo.estado,
    ...(fallo.voces || []),
    ...(fallo.normasConsideradas || fallo.normas || []),
    ...(fallo.sumarios || []).flatMap((sumario) => [sumario.titulo, sumario.texto]),
  ].filter(Boolean).join(" "));
}

export default function FallosResults() {
  const go = useGo();
  const { params, setParam, setParams, clearParams } = useFallosParams();

  const {
    materia, voz, fecha, norma, cita, estado,
    secretaria, sort, soloConResena, acuerdoFecha, query,
    acuerdoAnio, acuerdoMes,
  } = params;

  const rows = useMemo(() => {
    let base = [...fallos];
    if (materia)      base = base.filter((f) => f.materia === materia);
    if (voz)          base = base.filter((f) => (f.voces || []).includes(voz));
    if (fecha)        base = base.filter((f) => f.fecha === fecha);
    if (norma)        base = base.filter((f) => (f.normasConsideradas || f.normas || []).includes(norma));
    if (cita)         base = base.filter((f) => f.cita === cita);
    if (estado)       base = base.filter((f) => f.estado === estado);
    if (secretaria)   base = base.filter((f) => String(f.secretaria || f.nroSecretaria || f.numeroSecretaria || "").includes(secretaria.replace(/\D+/g, "")));
    if (soloConResena) base = base.filter((f) => hasResena(f));
    if (acuerdoFecha) base = base.filter((f) => f.fecha === acuerdoFecha);
    if (query) {
      const needle = normalizeSearch(query).replace(/^fallos\s*:?\s*/i, "fallos ");
      const compactNeedle = needle.replace(/[^a-z0-9]+/g, "");
      base = base.filter((f) => {
        const haystack = searchableText(f);
        const compactHaystack = haystack.replace(/[^a-z0-9]+/g, "");
        return haystack.includes(needle) || compactHaystack.includes(compactNeedle);
      });
    }
    const parseFecha = (f) => {
      const [d, m, y] = String(f.fecha || "").split("/");
      return y && m && d ? new Date(+y, +m - 1, +d) : new Date(0);
    };
    return [...base].sort((a, b) => {
      if (sort === "fecha") return parseFecha(b) - parseFecha(a);
      return String(a[sort] || "").localeCompare(String(b[sort] || ""));
    });
  }, [materia, voz, fecha, norma, cita, estado, secretaria, sort, soloConResena, acuerdoFecha, query]);

  return (
    <Page
      breadcrumb={{
        trail: [
          { label: "Decisiones", route: "home" },
          { label: "Sentencias", route: "home" },
        ],
        current: { label: "Fallos" },
      }}
    >
      <FallosPageHeader rows={rows} params={params} onClear={clearParams} />

      <main className="fallos-results-grid" style={{ alignItems: "start" }}>
        <aside className="space-y-4">
          <FiltrosFallos
            params={params}
            setParam={setParam}
            onClear={clearParams}
            materia={materia}
            estado={estado}
            soloConResena={Boolean(soloConResena)}
            setSoloConResena={(v) => setParam("soloConResena", v)}
            acuerdoAnio={acuerdoAnio || ""}
            setAcuerdoAnio={(v) => setParams({ acuerdoAnio: v, acuerdoMes: "", acuerdoFecha: "" })}
            acuerdoMes={acuerdoMes || ""}
            setAcuerdoMes={(v) => setParams({ acuerdoMes: v, acuerdoFecha: "" })}
            acuerdoFecha={acuerdoFecha || ""}
            setAcuerdoFecha={(v) => setParam("acuerdoFecha", v)}
            materias={materias}
            estados={estados}
          />
        </aside>

        <div className="overflow-hidden rounded-xl border border-[#e0e0e0] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between border-b border-[#e5e5e5] bg-[#f6f8fb] px-4 py-3">
            <span className="text-[13px] text-[#888]">
              {rows.length} {rows.length === 1 ? "resultado" : "resultados"}
            </span>
            <div className="flex items-center gap-2 text-[13px] text-[#666]">
              <ExportMenu
                disabled={rows.length === 0}
                onExportCsv={() => exportFallosCsv(rows)}
                onExportPdf={() => exportFallosPdf(rows, params)}
              />
              <span className="font-medium text-[#555]">Ordenar por:</span>
              <select
                className="h-[34px] rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px] text-[#444] outline-none transition focus:border-[#0072bb]"
                value={sort}
                onChange={(e) => setParam("sort", e.target.value)}
              >
                <option value="fecha">Fecha</option>
                <option value="causa">Autos</option>
                <option value="materia">Materia</option>
                <option value="estado">Estado</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-[#eeeeee]">
            {rows.map((row) =>
              soloConResena && row.resena ? (
                <ResenaRow key={row.id} row={row} />
              ) : (
                <FalloRow
                  key={row.id}
                  row={row}
                  onOpen={(id) => go(`fallo/${id}`)}
                  onOpenResena={(id) => go("fallo", { id, panel: "resena" })}
                  onSetSort={(v) => setParam("sort", v)}
                />
              )
            )}
          </div>
        </div>
      </main>
    </Page>
  );
}
