import { useGo } from "../../hooks/useGo";
import { useState, useMemo } from "react";
import FilterCard from "../FilterCard";
import Field from "../Field";
import ActionButton from "../ActionButton";
import { fallos } from "../../data/fallos";

const SECRETARIAS = ["Civil", "Penal", "Laboral", "Contencioso Administrativo", "Originario"];
const JUECES = ["Rosatti", "Rosenkrantz", "Lorenzetti", "Argibay", "Fayt", "Highton de Nolasco", "Maqueda", "Petracchi", "Zaffaroni"];

// Construye la estructura año → mes → [fechas] desde los fallos reales
function buildAcuerdos(fallos) {
  const map = {};
  fallos.forEach(({ fecha }) => {
    if (!fecha) return;
    const [, mes, anio] = fecha.split("/");
    if (!map[anio]) map[anio] = {};
    if (!map[anio][mes]) map[anio][mes] = [];
    if (!map[anio][mes].includes(fecha)) map[anio][mes].push(fecha);
  });
  // Ordenar fechas dentro de cada mes
  Object.values(map).forEach(meses =>
    Object.values(meses).forEach(arr => arr.sort((a, b) => {
      const [da] = a.split("/").map(Number);
      const [db] = b.split("/").map(Number);
      return db - da;
    }))
  );
  return map;
}

export default function FiltrosFallos({
  params = {},
  setParam,
  onClear,
  materia, estado,
  soloConResena, setSoloConResena,
  acuerdoAnio, setAcuerdoAnio,
  acuerdoMes, setAcuerdoMes,
  acuerdoFecha, setAcuerdoFecha,
  materias, estados,
}) {
  const go = useGo();
  const [showMasFiltros, setShowMasFiltros] = useState(false);
  const [autos, setAutos] = useState(params?.autos || "");
  const [desde, setDesde] = useState(params?.desde || "");
  const [hasta, setHasta] = useState(params?.hasta || "");
  const [declara, setDeclara] = useState(params?.declara || "");

  const acuerdos = useMemo(() => buildAcuerdos(fallos), []);
  const anios = Object.keys(acuerdos).sort((a, b) => Number(b) - Number(a));
  const meses = acuerdoAnio ? Object.keys(acuerdos[acuerdoAnio] || {}).sort((a, b) => Number(b) - Number(a)) : [];
  const dias = (acuerdoAnio && acuerdoMes) ? (acuerdos[acuerdoAnio]?.[acuerdoMes] || []) : [];

  function handleClear() {
    if (onClear) onClear();
    else go("fallos");
  }

  return (
    <FilterCard title="Filtrar resultados" onClear={handleClear}>

      {/* Toggle reseña */}
      <div className="rounded-lg border border-[#d9e8f5] bg-white px-3 py-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13px] font-medium text-[#444]">Tiene reseña</span>
          <button
            type="button"
            role="switch"
            aria-checked={soloConResena}
            onClick={() => setSoloConResena(!soloConResena)}
            style={{ backgroundColor: soloConResena ? "#0072bb" : "#cbd5e1" }}
            className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0072bb]/20"
          >
            <span
              style={{ transform: soloConResena ? "translateX(22px)" : "translateX(2px)" }}
              className="inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200"
            />
          </button>
        </div>
      </div>

      {/* Acuerdo — cascada año → mes → día desde datos reales */}
      <div className="rounded-lg border border-[#d9e8f5] bg-white px-3 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="shrink-0 text-[13px] font-medium text-[#444]">Acuerdo</span>
          <div className="ml-auto flex min-w-0 items-center gap-0.5">

            {!acuerdoAnio && (
              <select
                value=""
                onChange={(e) => setAcuerdoAnio(e.target.value)}
                style={{ backgroundColor: "#ffffff", color: "#555555" }}
                className="h-5 w-[56px] rounded-full border border-[#d9d9d9] px-1 text-center text-[11px] font-medium outline-none transition focus:border-[#0072bb]"
              >
                <option value="">Año</option>
                {anios.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            )}
            {acuerdoAnio && (
              <button type="button" onClick={() => setAcuerdoAnio("")}
                className="h-5 min-w-[38px] rounded-full bg-[#e9eef5] px-1.5 text-[11px] font-medium text-[#556] transition hover:bg-[#dde6f1]">
                {acuerdoAnio}
              </button>
            )}

            {acuerdoAnio && <span className="text-[11px] text-[#c7c7c7]">/</span>}

            {acuerdoAnio && !acuerdoMes && (
              <select
                value=""
                onChange={(e) => setAcuerdoMes(e.target.value)}
                style={{ backgroundColor: "#ffffff", color: "#555555" }} className="h-5 w-[56px] rounded-full border border-[#d9d9d9] px-1 text-center text-[11px] font-medium outline-none transition focus:border-[#0072bb]"
              >
                <option value="">Mes</option>
                {meses.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            )}
            {acuerdoMes && (
              <button type="button" onClick={() => setAcuerdoMes("")}
                className="h-5 min-w-[28px] rounded-full bg-[#e9eef5] px-1.5 text-[11px] font-medium text-[#556] transition hover:bg-[#dde6f1]">
                {acuerdoMes}
              </button>
            )}

            {acuerdoMes && <span className="text-[11px] text-[#c7c7c7]">/</span>}

            {acuerdoAnio && acuerdoMes && !acuerdoFecha && (
              <select
                value=""
                onChange={(e) => setAcuerdoFecha(e.target.value)}
                style={{ backgroundColor: "#ffffff", color: "#555555" }} className="h-5 w-[48px] rounded-full border border-[#d9d9d9] px-1 text-center text-[11px] font-medium outline-none transition focus:border-[#0072bb]"
              >
                <option value="">Día</option>
                {dias.map(f => <option key={f} value={f}>{f.split("/")[0]}</option>)}
              </select>
            )}
            {acuerdoFecha && (
              <button type="button" onClick={() => setAcuerdoFecha("")}
                className="h-5 min-w-[24px] rounded-full bg-[#0072bb] px-1.5 text-[11px] font-semibold text-white transition hover:bg-[#005ea6]">
                {acuerdoFecha.split("/")[0]}
              </button>
            )}

          </div>
        </div>
      </div>

            {/* Materia */}
            <Field label="">
        <select
          className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
          value={materia || ""}
          onChange={(e) => go("fallos", { ...state, materia: e.target.value })}
        >
          <option value="">Materia</option>
          {materias.map((m) => <option key={m}>{m}</option>)}
        </select>
      </Field>

      {/* Texto libre */}
      <Field label="Texto libre">
        <input
          className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
          placeholder="Palabras clave, doctrina..."
        />
      </Field>

      {/* Autos */}
      <Field label="Autos">
        <input
          className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
          placeholder="Ej. Mendoza c/ Estado Nacional"
          value={autos}
          onChange={(e) => setAutos(e.target.value)}
        />
      </Field>


      {/* Estado */}
      <Field label="Estado">
        <select
          className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
          value={estado || ""}
          onChange={(e) => go("fallos", { ...state, estado: e.target.value })}
        >
          <option value="">Todos</option>
          {estados.map((e) => <option key={e} value={e}>{e}</option>)}
        </select>
      </Field>

      {/* Fechas */}
      <div className="grid grid-cols-2 gap-2">
        <Field label="Fecha desde">
          <input type="date"
            className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
            value={desde} onChange={(e) => setDesde(e.target.value)} />
        </Field>
        <Field label="Fecha hasta">
          <input type="date"
            className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
            value={hasta} onChange={(e) => setHasta(e.target.value)} />
        </Field>
      </div>

      {/* Más filtros */}
      <button type="button" onClick={() => setShowMasFiltros(v => !v)}
        className="text-left text-[12px] font-semibold text-[#0072bb] hover:underline">
        {showMasFiltros ? "− Menos filtros" : "+ Más filtros"}
      </button>

      {showMasFiltros && (
        <div className="grid gap-4 rounded-xl border border-[#e5e5e5] bg-[#f8fafc] p-3">
          <Field label="Declara">
            <select className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
              value={declara} onChange={(e) => setDeclara(e.target.value)}>
              <option value="">Cualquiera</option>
              <option value="Inconstitucionalidad">Inconstitucionalidad</option>
              <option value="Arbitrariedad">Arbitrariedad</option>
            </select>
          </Field>
          <Field label="Secretaría">
            <select className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]">
              <option value="">Todas</option>
              {SECRETARIAS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="Por juez">
            <select className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]">
              <option value="">Todos</option>
              {JUECES.map((j) => <option key={j}>{j}</option>)}
            </select>
          </Field>
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <ActionButton primary>Buscar</ActionButton>
        <button type="button" onClick={() => go("home")}
          className="text-[11px] text-[#888] hover:text-[#0072bb] hover:underline">
          Búsqueda avanzada →
        </button>
      </div>

    </FilterCard>
  );
}
