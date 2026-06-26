export default function AdvancedSelector({ showAdvanced, mode, setMode, setShowAdvanced }) {
  return (
    <div className="mt-6">
      <div className="border-t border-[#cfe1f3] pt-4 mb-3 flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.07em] text-[#b0c4d4]">
          Búsqueda avanzada
        </span>
        {showAdvanced && (
          <button
            type="button"
            onClick={() => setShowAdvanced(false)}
            className="flex items-center gap-1 text-[12px] text-[#0072bb] hover:underline"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M5 12l7-7M5 12l7 7"/>
            </svg>
            Volver a búsqueda unificada
          </button>
        )}
      </div>

      <div className="flex gap-3">
        <CorpusBtn
          label="Fallos"
          desc="Encontrar sentencias con variables combinables"
          active={showAdvanced && mode === "fallos"}
          onClick={() => { setMode("fallos"); setShowAdvanced(true); }}
        />
        <CorpusBtn
          label="Sumarios"
          desc="Encontrar jurisprudencia con variables combinables"
          active={showAdvanced && mode === "sumarios"}
          onClick={() => { setMode("sumarios"); setShowAdvanced(true); }}
        />
      </div>
    </div>
  );
}

function CorpusBtn({ label, desc, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "relative flex-1 rounded-xl border px-5 py-4 text-left transition-all",
        active
          ? "border-[#9fc8eb] bg-[#eef6fd]"
          : "border-[#d8e7f5] bg-white hover:border-[#9fc8eb] hover:bg-[#f7fbff]",
      ].join(" ")}
    >
      <div className="flex items-center justify-between">
        <div className="text-[16px] font-semibold text-[#0072bb]">{label}</div>
        <svg
          width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          className={active ? "text-[#9fc8eb]" : "text-[#c8dcea]"}
          aria-hidden="true"
        >
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </div>
      <div className="mt-1 text-[12px] leading-[1.5] text-[#7a94a8]">{desc}</div>
    </button>
  );
}
