import { useEffect, useMemo, useRef, useState } from "react";

import VozChip from "../../VozChip";
import { VOCES } from "./data";
import { FieldLabel } from "./ui";

export default function VocesCombobox({ selected, onAdd, onRemove }) {
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const suggestions = useMemo(() => {
    const q = input.trim().toLowerCase();
    if (!q) return [];
    return VOCES.filter((v) => v.toLowerCase().includes(q) && !selected.includes(v)).slice(0, 6);
  }, [input, selected]);

  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref}>
      <FieldLabel>Voces jurídicas</FieldLabel>

      <div className="relative">
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Escribí una voz, ej. Amparo…"
          className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-[#0072bb] focus:ring-2 focus:ring-[#0072bb]/10"
        />

        {open && suggestions.length > 0 && (
          <div className="absolute left-0 right-0 top-11 z-20 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            {suggestions.map((v) => (
              <button
                key={v}
                type="button"
                onMouseDown={() => {
                  onAdd(v);
                  setInput("");
                  setOpen(false);
                }}
                className="block w-full px-4 py-2.5 text-left text-sm text-slate-700 transition hover:bg-[#f0f7ff] hover:text-[#0072bb]"
              >
                {v}
              </button>
            ))}
          </div>
        )}
      </div>

      {selected.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {selected.map((v) => (
            <VozChip
              key={v}
              active
              removable
              onRemove={() => onRemove(v)}
            >
              {v}
            </VozChip>
          ))}
        </div>
      )}
    </div>
  );
}