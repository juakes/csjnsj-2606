import { useMemo, useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

import { detectQueryType } from "../../../utils/detectQueryType";
import { lookupFalloExacto } from "../../../data/fallos/index";
import { useGo } from "../../../hooks/useGo";
import { EXAMPLES, VOCES } from "./data";
import { Tag } from "./ui";
import VozChip from "../../VozChip";

const PLACEHOLDER = "Buscar fallos y sumarios por texto libre, expediente, cita o voz jurídica";

const TYPE_TAG = {
  cita:       { label: "CITA",       color: "blue"  },
  expediente: { label: "EXPEDIENTE", color: "amber" },
  id:         { label: "ID CSJN",    color: "blue"  },
  voz:        { label: "VOZ",        color: "green" },
  autos:      { label: "AUTOS",      color: "slate" },
};

const HINT_TYPES = new Set(["cita", "expediente", "id", "voz", "autos"]);

function normalize(str) {
  return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function VocesDropdown({ sugerencias, anchorRef, activeIndex, onSelect }) {
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });

  useEffect(() => {
    if (!anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({
      top: rect.bottom + window.scrollY + 4,
      left: rect.left + window.scrollX,
      width: rect.width,
    });
  }, [sugerencias]);

  return createPortal(
    <div
      style={{
        position: "absolute",
        top: pos.top,
        left: pos.left,
        width: pos.width,
        zIndex: 9999,
      }}
      className="overflow-hidden rounded-xl border border-[#d8e7f5] bg-white shadow-lg"
    >
      <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-[#8fa3b8]">
        Voces jurídicas
      </div>
      {sugerencias.map((voz, idx) => (
        <button
          key={voz}
          type="button"
          onMouseDown={(e) => { e.preventDefault(); onSelect(voz); }}
          className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] transition-colors ${
            idx === activeIndex
              ? "bg-[#f0f7ff] text-[#0072bb]"
              : "text-[#2f3640] hover:bg-[#f7fbff] hover:text-[#0072bb]"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12" height="12" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
            className="shrink-0 text-[#185FA5]/60" aria-hidden="true"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
            <path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z" />
          </svg>
          {voz}
        </button>
      ))}
    </div>,
    document.body
  );
}

export default function SimpleSearch({
  query,
  setQuery,
  vocesSeleccionadas,
  setVocesSeleccionadas,
  onNavigate,
}) {
  const go = useGo();
  const detected = useMemo(() => detectQueryType(query), [query]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [hintDismissed, setHintDismissed] = useState(false);
  const inputRef = useRef(null);
  const inputRowRef = useRef(null);
  const queryRef = useRef(query);
  useEffect(() => { queryRef.current = query; }, [query]);

  useEffect(() => { setHintDismissed(false); }, [query]);

  const sugerencias = useMemo(() => {
    const term = query.trim();
    if (term.length < 2) return [];
    const n = normalize(term);
    return VOCES.filter(
      (voz) => normalize(voz).includes(n) && !vocesSeleccionadas.includes(voz)
    ).slice(0, 8);
  }, [query, vocesSeleccionadas]);

  useEffect(() => {
    setDropdownOpen(sugerencias.length > 0);
    setActiveIndex(-1);
  }, [sugerencias]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (inputRowRef.current && !inputRowRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSearch() {
    const text = queryRef.current.trim();
    if (!text && vocesSeleccionadas.length === 0) return;
    setDropdownOpen(false);

    // Si es cita o expediente exacto, ir directo al fallo
    const detectedNow = detectQueryType(text);
    if (detectedNow && (detectedNow.type === "cita" || detectedNow.type === "expediente")) {
      const fallo = lookupFalloExacto(text, detectedNow.type);
      if (fallo) {
        go("fallo", { id: fallo.id });
        return;
      }
    }

    onNavigate?.("", { target: "search", query: text, voces: vocesSeleccionadas });
  }

  function handleSelectVoz(voz) {
    setVocesSeleccionadas((prev) => [...prev, voz]);
    setQuery("");
    setDropdownOpen(false);
    inputRef.current?.focus();
  }

  function handleRemoveVoz(voz) {
    setVocesSeleccionadas((prev) => prev.filter((v) => v !== voz));
  }

  function handleKeyDown(e) {
    if (!dropdownOpen) {
      if (e.key === "Enter") handleSearch();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, sugerencias.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && sugerencias[activeIndex]) {
        handleSelectVoz(sugerencias[activeIndex]);
      } else {
        handleSearch();
      }
    } else if (e.key === "Escape") {
      setDropdownOpen(false);
    }
  }

  const showHint =
    !dropdownOpen &&
    !hintDismissed &&
    detected &&
    HINT_TYPES.has(detected.type) &&
    query.trim().length >= 3;

  const tagInfo = detected ? TYPE_TAG[detected.type] : null;

  return (
    <div className="animate-[fadeSlideDown_220ms_ease-out]">
      <div ref={inputRowRef} className="relative">
        <div className="flex overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition-shadow focus-within:border-[#0072bb] focus-within:shadow-md">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => { if (sugerencias.length > 0) setDropdownOpen(true); }}
            placeholder={PLACEHOLDER}
            className="h-14 min-w-0 flex-1 bg-transparent px-5 text-base text-slate-800 outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={handleSearch}
            className="flex h-14 items-center gap-2 bg-[#0072bb] px-6 text-white transition hover:bg-[#005ea6]"
          >
            Buscar
          </button>
        </div>

        {/* Portal dropdown — renderiza en body para evitar clipping */}
        {dropdownOpen && sugerencias.length > 0 && (
          <VocesDropdown
            sugerencias={sugerencias}
            anchorRef={inputRowRef}
            activeIndex={activeIndex}
            onSelect={handleSelectVoz}
          />
        )}

        {/* Hint de tipo detectado */}
        {showHint && tagInfo && (
          <div className="mt-2 flex items-center gap-2">
            <Tag color={tagInfo.color}>{tagInfo.label}</Tag>
            <span className="text-[13px] text-[#4c637a]">{query.trim()}</span>
            <button
              type="button"
              onClick={() => setHintDismissed(true)}
              aria-label="Ignorar detección y buscar como texto libre"
              className="ml-1 flex h-4 w-4 items-center justify-center rounded-full text-[#9aafbf] transition hover:bg-[#e8f0f8] hover:text-[#4c637a]"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Chips de voces seleccionadas */}
      {vocesSeleccionadas.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {vocesSeleccionadas.map((voz) => (
            <VozChip key={voz} removable onRemove={() => handleRemoveVoz(voz)}>
              {voz}
            </VozChip>
          ))}
        </div>
      )}

      {/* Ejemplos */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400">Ejemplos:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex.label}
            type="button"
            onClick={() => { setQuery(ex.label); inputRef.current?.focus(); }}
            className="group flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs transition hover:border-[#0072bb] hover:bg-[#f0f7ff]"
          >
            <Tag color={
              ex.tag === "cita" ? "blue" :
              ex.tag === "expediente" ? "amber" :
              ex.tag === "voz" ? "green" : "slate"
            }>
              {ex.tag}
            </Tag>
            <span className="text-slate-600 group-hover:text-[#0072bb]">{ex.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
