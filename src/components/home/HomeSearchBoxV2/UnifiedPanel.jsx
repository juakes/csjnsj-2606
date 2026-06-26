import { useState } from "react";
import { MINISTROS_ACTUALES, MINISTROS_HISTORICOS } from "./data";
import { FieldLabel, Pill, SelectInput, TextInput } from "./ui";
import VocesCombobox from "./VocesCombobox";

/**
 * Panel único de búsqueda avanzada.
 *
 * Reemplaza la antigua separación FallosPanel / SumariosPanel.
 * Usa los mismos campos que la búsqueda de fallos y agrega, en segundo
 * lugar (justo después de "Texto libre"), el campo de Voces jurídicas
 * con autocompletar (VocesCombobox), tal cual estaba en sumarios.
 */
export default function UnifiedPanel({ state, set }) {
  const [showMore, setShowMore] = useState(false);
  const [excluir, setExcluir] = useState([]);
  const toggleEx = k => setExcluir(p => p.includes(k) ? p.filter(x => x !== k) : [...p, k]);

  return (
    <div className="grid gap-5">
      <TextInput
        label="Texto libre"
        value={state.textoLibre}
        onChange={v => set(s => ({ ...s, textoLibre: v }))}
        placeholder="Buscar por palabras clave, doctrina o contenido…"
      />

      <VocesCombobox
        selected={state.voces}
        onAdd={(v) =>
          set((s) => ({ ...s, voces: [...s.voces, v] }))
        }
        onRemove={(v) =>
          set((s) => ({ ...s, voces: s.voces.filter((x) => x !== v) }))
        }
        chipVariant="voz"
      />

      <TextInput
        label="Autos"
        value={state.autos}
        onChange={v => set(s => ({ ...s, autos: v }))}
        placeholder="Ej. Mendoza c/ Estado Nacional"
      />

      <div>
        <FieldLabel>Sentencias que declaran</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {["Inconstitucionalidad", "Arbitrariedad"].map(item => (
            <Pill
              key={item}
              active={state.flags?.includes(item)}
              onClick={() => set(s => ({
                ...s,
                flags: s.flags?.includes(item)
                  ? s.flags.filter(x => x !== item)
                  : [...(s.flags || []), item]
              }))}
            >
              {item}
            </Pill>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <TextInput type="date" label="Fecha desde" value={state.desde} onChange={v => set(s => ({ ...s, desde: v }))} />
        <TextInput type="date" label="Fecha hasta" value={state.hasta} onChange={v => set(s => ({ ...s, hasta: v }))} />
      </div>

      <div>
        <FieldLabel>ID CSJN</FieldLabel>
        <div className="grid grid-cols-[1fr_20px_1fr] items-center gap-1">
          <input
            value={state.csjnAnio || ""}
            onChange={e => set(s => ({ ...s, csjnAnio: e.target.value }))}
            placeholder="Año"
            className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#0072bb]"
          />
          <span className="text-center text-slate-400">:</span>
          <input
            value={state.csjnNumero || ""}
            onChange={e => set(s => ({ ...s, csjnNumero: e.target.value }))}
            placeholder="Número"
            className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#0072bb]"
          />
        </div>
      </div>

      <SelectInput
        label="Tribunal"
        value={state.tribunal}
        onChange={v => set(s => ({ ...s, tribunal: v }))}
        options={["Corte Suprema de Justicia de la Nación", "Cámara Nacional de Apelaciones", "Cámara Federal", "Juzgado Federal"]}
      />

      <div className="grid gap-3 sm:grid-cols-4">
        <TextInput label="Nro. de Expte." value={state.nroExpte} onChange={v => set(s => ({ ...s, nroExpte: v }))} />
        <TextInput label="Año" value={state.expteAnio} onChange={v => set(s => ({ ...s, expteAnio: v }))} />
        <TextInput label="Tomo" value={state.tomo} onChange={v => set(s => ({ ...s, tomo: v }))} />
        <TextInput label="Letra" value={state.letra} onChange={v => set(s => ({ ...s, letra: v }))} />
      </div>

      <div>
        <button
          type="button"
          onClick={() => setShowMore(v => !v)}
          className="flex items-center gap-2 text-sm font-semibold text-[#0072bb] hover:underline"
        >
          <span>{showMore ? "− Ocultar filtros adicionales" : "+ Más filtros"}</span>
        </button>

        {showMore && (
          <div className="mt-4 grid gap-5 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <div>
              <FieldLabel>Por juez</FieldLabel>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="pb-2 text-left font-semibold">Ministro</th>
                      <th className="pb-2 text-center font-semibold">Voto mayoría</th>
                      <th className="pb-2 text-center font-semibold">Disidencia</th>
                      <th className="pb-2 text-center font-semibold">Todos sus votos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MINISTROS_ACTUALES.map(m => (
                      <tr key={m}>
                        <td className="py-1.5 text-slate-700">{m}</td>
                        <td className="py-1.5 text-center"><input type="checkbox" className="accent-[#0072bb]" /></td>
                        <td className="py-1.5 text-center"><input type="checkbox" className="accent-[#0072bb]" /></td>
                        <td className="py-1.5 text-center"><input type="checkbox" className="accent-[#0072bb]" /></td>
                      </tr>
                    ))}
                    <tr><td colSpan={4} className="pt-2 pb-1"><div className="border-t border-slate-200" /></td></tr>
                    {MINISTROS_HISTORICOS.map(m => (
                      <tr key={m} className="text-slate-500">
                        <td className="py-1.5">{m}</td>
                        <td className="py-1.5 text-center"><input type="checkbox" className="accent-[#0072bb]" /></td>
                        <td className="py-1.5 text-center"><input type="checkbox" className="accent-[#0072bb]" /></td>
                        <td className="py-1.5 text-center"><input type="checkbox" className="accent-[#0072bb]" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <FieldLabel>Por norma</FieldLabel>
              <div className="grid gap-3">
                <SelectInput options={["Ley", "Decreto", "Resolución", "Constitución Nacional"]} placeholder="Tipo de norma" />
                <div className="grid gap-3 sm:grid-cols-3">
                  <TextInput placeholder="Nro. de norma" />
                  <TextInput placeholder="Artículo" />
                  <TextInput placeholder="Año" />
                </div>
                <SelectInput placeholder="Denominación" options={[]} />
                <SelectInput placeholder="Emisor" options={[]} />
                <SelectInput placeholder="Jurisdicción" options={[]} />
              </div>
            </div>

            <div>
              <FieldLabel>Excluir de la búsqueda</FieldLabel>
              <div className="flex flex-wrap gap-2">
                {["Inadmisibles", "Remisión a precedentes", "Competencias y honorarios"].map(k => (
                  <Pill key={k} active={excluir.includes(k)} onClick={() => toggleEx(k)}>{k}</Pill>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <SelectInput label="Secretaría" options={[]} />
              <SelectInput label="Cuestiones federales" options={[]} />
              <SelectInput label="Causales de inadmisibilidad" options={[]} />
              <SelectInput label="Tipo de recurso" options={[]} />
              <SelectInput label="Vía de acceso a la Corte" options={[]} />
              <SelectInput label="Remisión" options={[]} />
            </div>

            <div className="flex flex-wrap gap-4 border-t border-slate-200 pt-4">
              {["Amicus Curiae", "Audiencia pública", "Art. 16 Ley 48"].map(k => (
                <label key={k} className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" className="accent-[#0072bb]" /> {k}
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
