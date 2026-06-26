import { useEffect, useState } from "react";
import { useGo } from "../../../hooks/useGo";
import { EMPTY_STATE, EXAMPLES } from "./data";
import { AnimationStyles } from "./ui";
import AdvancedSearchPanel from "./AdvancedSearchPanel";
import AdvancedSelector from "./AdvancedSelector";
import SimpleSearch from "./SimpleSearch";

export default function HomeSearchBoxV2({ onNavigate }) {
  const go = useGo();
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("fallos");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [advState, setAdvState] = useState(EMPTY_STATE);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [vocesSeleccionadas, setVocesSeleccionadas] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % EXAMPLES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  function handleSetMode(nextMode) {
    setMode(nextMode);
    setAdvState(EMPTY_STATE);
  }

  function handleVolver() {
    setShowAdvanced(false);
    setAdvState(EMPTY_STATE);
  }

  return (
    <section className="mx-auto mt-8 max-w-6xl px-6">
      <AnimationStyles />
      <div className="relative rounded-[28px] border border-[#cfe1f3] bg-[#f4faff] px-6 py-10 shadow-sm sm:px-10 sm:py-12 overflow-visible">

        {/* Ayuda — siempre visible */}
        <button
          type="button"
          onClick={() => go("ayuda-busqueda")}
          className="absolute right-6 top-6 flex items-center gap-1 rounded-full border border-[#d8e6f4] bg-white/90 px-3 py-1.5 text-[12px] font-medium text-[#5d6b82] shadow-sm transition hover:border-[#0072bb] hover:text-[#0072bb]"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#eef5fc] text-[11px] font-bold text-[#0072bb]">
            ?
          </span>
          Ayuda
        </button>

        <div className="mb-8 text-center">
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0072bb] sm:text-4xl">
            Fallos y Jurisprudencia
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Sentencias, sumarios, reseñas y jurisprudencia dictados por la Corte desde 1863
          </p>
        </div>

        {/* Input unificado — se oculta cuando hay panel avanzado abierto */}
        {!showAdvanced && (
          <SimpleSearch
            query={query}
            setQuery={setQuery}
            placeholderIndex={placeholderIndex}
            onNavigate={onNavigate}
            vocesSeleccionadas={vocesSeleccionadas}
            setVocesSeleccionadas={setVocesSeleccionadas}
          />
        )}

        {/* Separador + botones + volver inline */}
        <AdvancedSelector
          showAdvanced={showAdvanced}
          mode={mode}
          setMode={handleSetMode}
          setShowAdvanced={setShowAdvanced}
        />

        {/* Panel avanzado */}
        {showAdvanced && (
          <AdvancedSearchPanel
            mode={mode}
            state={advState}
            setState={setAdvState}
            onNavigate={onNavigate}
          />
        )}
      </div>
    </section>
  );
}
