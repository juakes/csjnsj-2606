import React, { useState } from "react";

import Chip from "./Chip";
import SearchSubsection from "./SearchSubsection";
import JudgeVoteTable from "./JudgeVoteTable";
import Input from "../forms/Input";
import Select from "../forms/Select";

export default function MoreOptionsFallos() {
  const [open, setOpen] = useState(false);
  const [excluir, setExcluir] = useState([]);

  const ministrosActuales = ["Rosatti", "Rosenkrantz", "Lorenzetti"];
  const ministrosHistoricos = ["Argibay", "Fayt", "García-Mansilla", "Highton de Nolasco", "Maqueda", "Petracchi", "Zaffaroni"];

  const toggleEx = (k) =>
    setExcluir((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0072bb] transition hover:border-[#0072bb] hover:bg-[#f7fbff]"
      >
        <span>{open ? "Menos filtros" : "Más filtros"}</span>
        <span className="text-slate-400">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="mt-4 grid gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div>
            <label className="text-xs font-semibold text-slate-600">Tema / Voces</label>
            <input
              placeholder="Ej.: daños y perjuicios"
              className="mt-1 h-11 w-full rounded-lg border border-slate-300 px-3 text-sm"
            />
          </div>

          <SearchSubsection title="Por juez">
            <JudgeVoteTable current={ministrosActuales} historical={ministrosHistoricos} />
          </SearchSubsection>

          <SearchSubsection title="Por norma">
            <div className="grid gap-3">
              <Select label="Tipo de norma" />
              <div className="grid gap-3 md:grid-cols-3">
                <Input label="Nro. de norma" />
                <Input label="Artículo" />
                <Input label="Año" />
              </div>
              <Select label="Denominación" />
              <Select label="Emisor" />
              <Select label="Jurisdicción" />
            </div>
          </SearchSubsection>

          <SearchSubsection title="Recusaciones y/o Excusaciones">
            <div className="grid gap-2 md:grid-cols-3">
              {ministrosActuales.map((m) => (
                <label key={m} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <input type="checkbox" className="accent-[#0072bb]" />
                  {m}
                </label>
              ))}
            </div>
          </SearchSubsection>

          <div className="rounded-xl border border-[#c9d7ee] bg-[#f6f9ff] p-4">
            <div className="mb-3 text-xs font-semibold text-slate-700">
              Excluir de la búsqueda
            </div>
            <div className="flex flex-wrap gap-2">
              {["Inadmisibles", "Remisión a precedentes", "Competencias y honorarios"].map((k) => (
                <Chip key={k} active={excluir.includes(k)} onClick={() => toggleEx(k)}>
                  {k}
                </Chip>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <Select label="Secretaría" />
            <Select label="Cuestiones federales" />
            <Select label="Causales de inadmisibilidad" />
            <Select label="Tipo de recurso" />
            <Select label="Vía de acceso a la Corte" />
            <Select label="Remisión" />
            <Select label="Sentido de resolución" />
          </div>

          <div className="flex flex-wrap gap-4 border-t border-slate-100 pt-4">
            {["Amicus Curiae", "Audiencia pública", "Art. 16 Ley 48"].map((k) => (
              <label key={k} className="flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" className="accent-[#0072bb]" />
                {k}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
