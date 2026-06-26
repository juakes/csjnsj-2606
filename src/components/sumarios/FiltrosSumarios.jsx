import { useState } from "react";
import { useGo } from "../../hooks/useGo";
import Field from "../Field";
import ActionButton from "../ActionButton";
import VocesCombobox from "../home/HomeSearchBoxV2/VocesCombobox";

function Chevron({ open }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M5.5 7.5L10 12l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FiltrosSumarios({
  params = {},
  voice,
  selectionMode,
  setSelectionMode,
  selectedCount = 0,
  onPrint,
}) {
  const go = useGo();
  const [open, setOpen] = useState(false);
  const [voces, setVoces] = useState(voice ? [voice] : []);
  const [textoLibre, setTextoLibre] = useState(params?.textoLibre || "");
  const [autos, setAutos] = useState(params?.autos || "");
  const [desde, setDesde] = useState(params?.desde || "");
  const [hasta, setHasta] = useState(params?.hasta || "");

  const printLabel = selectedCount > 0 ? "Imprimir selección" : "Imprimir todos";

  function applyFilters() {
    go("sumarios", {
      voice: voces[0] || undefined,
      textoLibre: textoLibre || undefined,
      autos: autos || undefined,
      desde: desde || undefined,
      hasta: hasta || undefined,
    });
  }

  function clearFilters() {
    setVoces([]);
    setTextoLibre("");
    setAutos("");
    setDesde("");
    setHasta("");
    go("sumarios");
  }

  return (
    <section className="rounded-xl border border-[#e0e0e0] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-[#d7e4f2] bg-[#f8fbff] px-3 py-1.5 text-[13px] font-semibold text-[#0072bb] transition hover:border-[#b9d5ee] hover:bg-[#edf6ff]"
            aria-expanded={open}
          >
            <Chevron open={open} />
            Filtrar sumarios
          </button>

        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e1e7ee] bg-[#fafafa] px-3 py-1.5 text-[12px] font-medium text-[#374151] transition hover:bg-[#f3f7fb]">
            <input
              type="checkbox"
              checked={selectionMode}
              onChange={(e) => setSelectionMode?.(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-[#b8c3cf] accent-[#0072bb]"
            />
            Seleccionar sumarios
          </label>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center rounded-full border border-[#c8d8ea] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0072bb] transition hover:bg-[#edf6ff]"
          >
            {printLabel}
          </button>

          <button
            type="button"
            onClick={clearFilters}
            className="text-[12px] text-[#0072bb] hover:underline"
          >
            Limpiar
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-4 rounded-xl bg-[#f8fafc] p-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <VocesCombobox
                selected={voces}
                onAdd={(v) =>
                  setVoces((current) =>
                    current.includes(v) ? current : [...current, v]
                  )
                }
                onRemove={(v) =>
                  setVoces((current) => current.filter((item) => item !== v))
                }
              />
            </div>

            <Field label="Texto libre">
              <input
                value={textoLibre}
                onChange={(e) => setTextoLibre(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") applyFilters(); }}
                className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
                placeholder="Buscar dentro del sumario"
              />
            </Field>

            <Field label="Autos">
              <input
                value={autos}
                onChange={(e) => setAutos(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") applyFilters(); }}
                className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
                placeholder="Carátula o partes"
              />
            </Field>

            <Field label="Fecha desde">
              <input
                type="date"
                value={desde}
                onChange={(e) => setDesde(e.target.value)}
                className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-2 text-[12px]"
              />
            </Field>

            <Field label="Fecha hasta">
              <input
                type="date"
                value={hasta}
                onChange={(e) => setHasta(e.target.value)}
                className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-2 text-[12px]"
              />
            </Field>
          </div>

          <div className="mt-4 flex justify-end">
            <ActionButton primary onClick={applyFilters}>
              Buscar
            </ActionButton>
          </div>
        </div>
      )}
    </section>
  );
}
