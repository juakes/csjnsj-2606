import { TextInput } from "./ui";
import VocesCombobox from "./VocesCombobox";

export default function SumariosPanel({ state, set }) {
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
    set((s) => ({
      ...s,
      voces: [...s.voces, v],
    }))
  }
  onRemove={(v) =>
    set((s) => ({
      ...s,
      voces: s.voces.filter((x) => x !== v),
    }))
  }
  chipVariant="voz"
/>
      <TextInput
        label="Autos"
        value={state.autos}
        onChange={v => set(s => ({ ...s, autos: v }))}
        placeholder="Ej. Arriola, Sebastián Omar"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <TextInput type="date" label="Fecha desde" value={state.desde} onChange={v => set(s => ({ ...s, desde: v }))} />
        <TextInput type="date" label="Fecha hasta" value={state.hasta} onChange={v => set(s => ({ ...s, hasta: v }))} />
      </div>
    </div>
  );
}
