import MateriaChip from "../MateriaChip";
import FavoriteButton from "../FavoriteButton";
import { useGo } from "../../hooks/useGo";
import { estadoStyle, estadoStyleDefault, cls as tokCls } from "../../styles/tokens";

export default function FalloHeader({ item, falloView, setFalloView }) {
  const go = useGo();
  const hasResena = Boolean(item?.resena?.titulo || item?.resena?.texto);
  const hasSumarios = Array.isArray(item?.sumarios) && item.sumarios.length > 0;

  return (
    <section className="mb-0">
      {/* Eyebrow */}
      <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
        <MateriaChip onClick={() => go("fallos", { materia: item.materia })}>
          {item.materia}
        </MateriaChip>
        <span className="text-[12px] text-[#ccc]">·</span>
        <button
          onClick={() => go("fallos", { date: item.fecha })}
          className="text-[11px] text-[#888] hover:text-[#0072bb] hover:underline transition-colors"
        >
          {item.fecha}
        </button>
        {item.expediente && (
          <>
            <span className="text-[12px] text-[#ccc]">·</span>
            <span className="font-mono text-[11px] text-[#999]">{item.expediente}</span>
          </>
        )}
      </div>

      {/* Causa */}
      <h1 className="max-w-[860px] text-[20px] font-medium leading-snug text-[#111]">
        {item.causa}
      </h1>

      {/* Cita + estado en texto plano */}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {item.cita && (
          <span className="text-[11px] text-[#888]">{item.cita}</span>
        )}
        {item.cita && item.estado && (
          <span className="text-[11px] text-[#ccc]">·</span>
        )}
        {item.estado && <EstadoBadge estado={item.estado} />}
        <span className="ml-auto">
          <FavoriteButton kind="fallo" id={item.id} size="md" label="Guardar fallo" />
        </span>
      </div>

      {/* Tabs integrados con la caja — el tab activo tapa el borde superior del artículo */}
      <div className="mt-5 flex items-end">
        <Tab active={falloView === "web"} onClick={() => setFalloView("web")}>
          Texto del fallo
        </Tab>
        {hasResena && (
          <Tab active={falloView === "resena"} onClick={() => setFalloView("resena")}>
            Reseña
          </Tab>
        )}
        <Tab active={falloView === "pdf"} onClick={() => setFalloView("pdf")}>
          PDF
        </Tab>
        {hasSumarios && (
          <Tab active={falloView === "sumarios"} onClick={() => setFalloView("sumarios")}>
            Sumarios
          </Tab>
        )}
      </div>
    </section>
  );
}

function Tab({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "relative mr-1 rounded-t-md border px-5 text-[13px] transition-colors",
        active
          ? "z-10 -mb-px border-b-white bg-white pb-[9px] pt-2 font-medium text-[#111] border-[#ddd]"
          : "border-transparent bg-[#f0f0f0] py-2 text-[#888] hover:text-[#444] border-[#ddd]",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function EstadoBadge({ estado }) {
  const style = estadoStyle[estado] || estadoStyleDefault;
  return (
    <span className={`${tokCls.badge} ${style}`}>
      {estado}
    </span>
  );
}
