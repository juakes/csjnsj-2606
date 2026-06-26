import FallosPanel from "./FallosPanel";
import SumariosPanel from "./SumariosPanel";

const MODE_CONFIG = {
  fallos: {
    buttonLabel: "Buscar fallos",
  },
  sumarios: {
    buttonLabel: "Buscar sumarios",
  },
};

export default function AdvancedSearchPanel({ mode, state, setState, onNavigate }) {
  const config = MODE_CONFIG[mode] ?? MODE_CONFIG.fallos;

  function handleSearch() {
    if (mode === "sumarios") {
      onNavigate?.("", {
        target: "sumarios",
        voice: state.voces?.[0] || undefined,
        voces: state.voces || [],
        textoLibre: state.textoLibre || undefined,
        autos: state.autos || undefined,
        desde: state.desde || undefined,
        hasta: state.hasta || undefined,
      });
      return;
    }

    onNavigate?.(state.textoLibre || state.autos || "", {
      autos: state.autos || undefined,
      desde: state.desde || undefined,
      hasta: state.hasta || undefined,
    });
  }

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-[#d8e7f5] bg-white p-5 shadow-sm animate-[fadeSlideDown_220ms_ease-out]">
      {mode === "sumarios" && (
        <SumariosPanel state={state} set={setState} />
      )}

      {mode === "fallos" && (
        <FallosPanel state={state} set={setState} />
      )}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleSearch}
          className="rounded-xl bg-[#0072bb] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#005ea6]"
        >
          {config.buttonLabel}
        </button>
      </div>
    </div>
  );
}
