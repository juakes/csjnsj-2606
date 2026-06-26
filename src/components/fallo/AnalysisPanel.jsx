import { useGo } from "../../hooks/useGo";
import Chip from "../Chip";
import VozChip from "../VozChip";
import { fallos } from "../../data/fallos";

const isText = (value) => typeof value === "string" && value.trim().length > 0;
const asArray = (value) => (Array.isArray(value) ? value.filter(Boolean) : []);

const normalize = (value) =>
  isText(value)
    ? value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
    : "";

const normalizeKey = (value) =>
  String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "")
    .trim();

function formatFalloCitation(value) {
  const citation = String(value || "").trim();
  if (!citation) return "Fallo";
  if (/^fallos\s*:/i.test(citation)) return citation.replace(/^fallos\s*:\s*/i, "Fallos ");
  if (/^fallos\s+/i.test(citation)) return citation;
  return `Fallos ${citation}`;
}

function getFalloLinkLabel(fallo) {
  const citation = typeof fallo === "string" ? fallo : fallo?.cita || fallo?.codigo || fallo?.id;
  return formatFalloCitation(citation);
}

function getSecretariaLabel(item) {
  const explicitValue =
    item?.secretaria || item?.nroSecretaria || item?.numeroSecretaria || item?.secretariaNumero;

  if (explicitValue) {
    const value = String(explicitValue).trim();
    return /^secretar/i.test(value) ? value : `Secretaría N° ${value}`;
  }

  const text = String(item?.textoHtml || item?.textoCompleto || "");
  const match = text.match(/Secretar[ií]a\s*(?:n[°ºoO]?\s*)?(\d+)/i);
  return match ? `Secretaría N° ${match[1]}` : null;
}

function resolveLinkedFalloId(fallo) {
  if (!fallo || typeof fallo === "string") return null;

  const directId = fallo.id ? normalizeKey(fallo.id) : null;
  const byId = directId
    ? fallos.find((item) => normalizeKey(item.id) === directId || normalizeKey(item.slug) === directId)
    : null;

  if (byId) return byId.id;

  const cita = normalizeKey(fallo.cita);
  const byCita = cita ? fallos.find((item) => normalizeKey(item.cita) === cita) : null;

  if (byCita) return byCita.id;

  const autos = normalizeKey(fallo.autos || fallo.causa || fallo.titulo);
  const byAutos = autos
    ? fallos.find((item) => normalizeKey(item.causa) === autos || normalizeKey(item.titulo) === autos)
    : null;

  return byAutos?.id || null;
}

function buildLinkedFalloState(fallo, label) {
  const linkedId = resolveLinkedFalloId(fallo);
  if (linkedId) return { id: linkedId };

  const citation = typeof fallo === "string" ? fallo : fallo?.cita || fallo?.codigo || label;
  const autos = typeof fallo === "string" ? null : fallo?.autos || fallo?.causa || fallo?.titulo;
  const slug = normalizeKey(citation || label) || "fallo-vinculado";

  return {
    id: `linked-${slug}`,
    linkedFallo: {
      id: `linked-${slug}`,
      cita: formatFalloCitation(citation),
      causa: autos || formatFalloCitation(citation),
      titulo: autos || formatFalloCitation(citation),
      fecha: typeof fallo === "object" && fallo?.anio ? String(fallo.anio) : "",
      expediente: "",
      materia: "",
      estado: "",
      voces: [],
      votos: [],
      sumarios: [],
      citanEsteFallo: [],
      fallosCitados: [],
      articulosBiblioteca: [],
      normasConsideradas: [],
      masInformacion: [],
      aperturaInstancia: [],
      resumen: "Vista de detalle simulada para el fallo seleccionado desde el análisis documental.",
    },
  };
}

function LinkedFalloList({ items }) {
  const go = useGo();
  return (
    <div className="space-y-2">
      {asArray(items).map((fallo) => {
        const label = getFalloLinkLabel(fallo);
        const state = buildLinkedFalloState(fallo, label);

        return (
          <button
            key={`${label}-${state.id}`}
            type="button"
            onClick={() => go("fallo", state)}
            className="block text-left text-[13px] font-normal leading-5 text-[#0072bb] hover:underline"
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

const getResenaItem = (item) => {
  if (item?.resena) return item.resena;
  return asArray(item?.masInformacion).find(
    (info) => info?.tipo === "reseña" || info?.tipo === "resena"
  );
};

export function hasAnalysisPanelContent({
  title,
  text,
  item,
  votosPorFallo,
  vocesPorFallo,
  panelContent,
}) {
  if (!item) return false;

  switch (title) {
    case "Votos":
      return asArray(item.votos).length > 0 || asArray(votosPorFallo?.[item.id]).length > 0;

    case "Reseña":
      return Boolean(getResenaItem(item));

    case "Voces jurídicas":
      return asArray(item.sumarios).length > 0;

    case "Dictamen":
      return Boolean(
        item.dictamen &&
          (isText(item.dictamen.pdf) || isText(item.dictamen.url) || isText(item.dictamen.titulo))
      );

    case "Citan a este fallo":
      return asArray(item.citanEsteFallo).length > 0;

    case "Fallos citados":
      return asArray(item.fallosCitados).length > 0 || asArray(panelContent?.fallosCitados).length > 0;

    case "Artículos en biblioteca":
      return asArray(item.articulosBiblioteca).length > 0;

    case "Normas consideradas":
      return asArray(item.normasConsideradas).length > 0 || asArray(panelContent?.normas).length > 0;

    case "Apertura de instancia":
      return asArray(item.aperturaInstancia).length > 0 || asArray(panelContent?.apertura).length > 0;

    case "Más información":
      return asArray(item.masInformacion).length > 0 || asArray(panelContent?.masInformacion).length > 0;

    default:
      return isText(text);
  }
}

export default function AnalysisPanel({
  title,
  text,
  item,
  open,
  setOpen,
  votosPorFallo,
  vocesPorFallo,
  panelContent,
  falloView,
}) {
  const go = useGo();
  const hasContent = hasAnalysisPanelContent({
    title,
    text,
    item,
    votosPorFallo,
    vocesPorFallo,
    panelContent,
  });

  if (!hasContent) return null;

  const isOpen = open[title];

  return (
    <div
      id={`panel-${title}`}
      className={`relative transition-colors duration-200 ${
        isOpen
          ? "before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-[2px] before:bg-[#0072bb]"
          : ""
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => ({ ...o, [title]: !o[title] }))}
        className={`group relative flex w-full items-center justify-between px-4 py-[10px] text-left transition-all duration-200 ${
          isOpen ? "bg-white" : "hover:bg-[#fafafa]"
        }`}
      >
        <span
          className={`text-[13px] transition-colors ${
            isOpen
              ? "font-medium text-[#111]"
              : "font-normal text-[#222] group-hover:text-[#0072bb]"
          }`}
        >
          {title}
        </span>

        <span
          className={`text-[14px] leading-none transition-colors ${
            isOpen ? "text-[#0072bb]" : "text-[#bbb] group-hover:text-[#0072bb]"
          }`}
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>

      <div className={`relative ${isOpen ? "block" : "hidden"}`}>
        <div
          className={`bg-white px-4 text-[13px] leading-6 text-[#555] transition-all duration-300 ease-out ${
            isOpen ? "max-h-[480px] overflow-y-auto py-3 opacity-100 scroll-smooth" : "max-h-0 overflow-hidden py-0 opacity-0"
          }`}
          id={`panel-body-${title}`}
          onScroll={(e) => {
            const el = e.currentTarget;
            const fade = el.nextElementSibling;
            if (!fade) return;
            const atBottom = el.scrollHeight - el.scrollTop <= el.clientHeight + 4;
            fade.style.opacity = atBottom ? "0" : "1";
          }}
        >
          <PanelBody
            title={title}
            text={text}
            item={item}
            votosPorFallo={votosPorFallo}
            vocesPorFallo={vocesPorFallo}
            panelContent={panelContent}
            falloView={falloView}
          />
        </div>
        {/* Fade indicator — visible cuando hay más contenido por debajo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent transition-opacity duration-200"
          style={{ opacity: 1 }}
        />
      </div>
    </div>
  );
}

function getVoteKind(voto) {
  const tipo = normalize(voto?.tipo);
  const decision = normalize(voto?.decision);

  if (tipo.includes("disid") || decision.includes("diferente decision")) return "disidencia";

  if (
    tipo.includes("concurr") ||
    tipo.includes("minoria") ||
    decision.includes("diferente redaccion")
  ) {
    return "minoria";
  }

  return "mayoria";
}

function getVoteAnchor(voto, item, index) {
  return (
    voto?.anchor ||
    voto?.htmlAnchor ||
    voto?.ctx ||
    voto?.considerando ||
    `voto-${item.id}-${index + 1}`
  );
}

function getVotePage(voto, index) {
  return voto?.paginaPdf || voto?.page || voto?.pagina || index + 1;
}

function VoteChips({ ministros }) {
  const go = useGo();
  return (
    <div className="flex flex-wrap gap-2">
      {asArray(ministros).map((juez) => (
        <Chip key={juez} onClick={() => go("fallos", { juez })}>
          {juez}
        </Chip>
      ))}
    </div>
  );
}

function VoteLink({ voto, item, index, falloView, children }) {
  const page = getVotePage(voto, index);
  const href = falloView === "pdf" ? `#pdf-page-${page}` : `#${getVoteAnchor(voto, item, index)}`;

  return (
    <a href={href} className="text-[12px] font-normal text-[#0072bb] hover:underline">
      {children}
    </a>
  );
}

function VoteBlock({ voto, item, index, falloView, variant }) {
  const go = useGo();
  const isDisidencia = variant === "disidencia";
  const title = isDisidencia ? "Disidencia" : variant === "minoria" ? "Concurrente" : "Mayoría";

  return (
    <div className="rounded-md bg-[#f8fafc] p-3">
      <div className="mb-2 font-semibold text-[#333]">{title}</div>
      <div className="flex flex-wrap items-center gap-2">
        <VoteChips ministros={voto.ministros} />
        {variant !== "mayoria" && (
          <VoteLink voto={voto} item={item} index={index} falloView={falloView}>
            {isDisidencia ? "Disidencia" : "Ver voto"}
          </VoteLink>
        )}
      </div>
    </div>
  );
}

function VotosBody({ item, votosPorFallo, falloView }) {
  const go = useGo();
  const votos = asArray(item.votos);

  if (!votos.length) {
    return <VoteChips ministros={votosPorFallo?.[item.id]} />;
  }

  const allCoincidentSameText = votos.every((voto) => getVoteKind(voto) === "mayoria");

  if (allCoincidentSameText) {
    return <VoteChips ministros={votos.flatMap((voto) => asArray(voto.ministros))} />;
  }

  const mayorias = votos.filter((voto) => getVoteKind(voto) === "mayoria");
  const minorias = votos.filter((voto) => getVoteKind(voto) === "minoria");
  const disidencias = votos.filter((voto) => getVoteKind(voto) === "disidencia");

  return (
    <div className="space-y-3">
      {mayorias.map((voto) => {
        const originalIndex = votos.indexOf(voto);

        return (
          <VoteBlock
            key={`mayoria-${originalIndex}`}
            voto={voto}
            item={item}
            index={originalIndex}
            falloView={falloView}
            variant="mayoria"
          />
        );
      })}

      {minorias.map((voto) => {
        const originalIndex = votos.indexOf(voto);

        return (
          <VoteBlock
            key={`minoria-${originalIndex}`}
            voto={voto}
            item={item}
            index={originalIndex}
            falloView={falloView}
            variant="minoria"
          />
        );
      })}

      {disidencias.map((voto) => {
        const originalIndex = votos.indexOf(voto);

        return (
          <VoteBlock
            key={`disidencia-${originalIndex}`}
            voto={voto}
            item={item}
            index={originalIndex}
            falloView={falloView}
            variant="disidencia"
          />
        );
      })}
    </div>
  );
}

function PanelBody({
  title,
  text,
  item,
  votosPorFallo,
  vocesPorFallo,
  panelContent,
  falloView,
}) {
  const go = useGo();
  if (title === "Votos") {
    return <VotosBody item={item} votosPorFallo={votosPorFallo} falloView={falloView} />;
  }

  if (title === "Reseña") {
    const resena = getResenaItem(item);

    return (
      <button
        type="button"
        onClick={() => go("fallo", { id: item.id, panel: "resena" })}
        className="block text-left text-[13px] font-semibold leading-5 text-[#0072bb] hover:underline"
      >
        {resena?.titulo || item.titulo}
      </button>
    );
  }

  if (title === "Voces jurídicas") {
    const voces = asArray(vocesPorFallo?.[item.id]).length
      ? asArray(vocesPorFallo?.[item.id])
      : asArray(item.voces);

    return (
      <div className="flex flex-wrap gap-2">
        {voces.map((voz) => (
          <VozChip
            key={voz}
            onClick={() =>
              go("sumarios", {
                fallo: item.id,
                voice: voz,
                forceReplaceFilters: true,
              })
            }
          >
            {voz}
          </VozChip>
        ))}
      </div>
    );
  }

  if (title === "Dictamen") {
    const href = item.dictamen?.pdf || item.dictamen?.url;

    return href ? (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="font-normal text-[#0072bb] hover:underline"
      >
        {item.dictamen?.titulo || "Ver dictamen"}
      </a>
    ) : (
      <p>{item.dictamen?.titulo}</p>
    );
  }

  if (title === "Citan a este fallo") {
    return <LinkedFalloList items={item.citanEsteFallo} />;
  }

  if (title === "Fallos citados") {
    const items = asArray(item.fallosCitados).length
      ? asArray(item.fallosCitados)
      : asArray(panelContent?.fallosCitados);

    return <LinkedFalloList items={items} />;
  }

  if (title === "Artículos en biblioteca") {
    return (
      <div className="space-y-2">
        {asArray(item.articulosBiblioteca).map((articulo) => (
          <a
            key={articulo.url || articulo.titulo}
            href={articulo.url}
            target="_blank"
            rel="noreferrer"
            className="block font-normal text-[#0072bb] hover:underline"
          >
            {articulo.titulo || articulo.url}
          </a>
        ))}
      </div>
    );
  }

  if (title === "Normas consideradas") {
    const items = asArray(item.normasConsideradas).length
      ? asArray(item.normasConsideradas)
      : asArray(panelContent?.normas);

    return (
      <div className="flex flex-wrap gap-2">
        {items.map((label) => (
          <Chip
            key={label}
            onClick={() =>
              go("fallos", {
                norma: label,
                forceReplaceFilters: true,
              })
            }
          >
            {label}
          </Chip>
        ))}
      </div>
    );
  }

  if (title === "Más información") {
    const secretaria = getSecretariaLabel(item);
    const chips = [
      item.estado ? { label: item.estado, state: { estado: item.estado, forceReplaceFilters: true } } : null,
      secretaria ? { label: secretaria, state: { secretaria, forceReplaceFilters: true } } : null,
    ].filter(Boolean);

    return (
      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <Chip key={chip.label} onClick={() => go("fallos", chip.state)}>
            {chip.label}
          </Chip>
        ))}
      </div>
    );
  }

  if (title === "Apertura de instancia") {
    const items = asArray(item.aperturaInstancia).length
      ? asArray(item.aperturaInstancia)
      : asArray(panelContent?.apertura);

    return (
      <div className="flex flex-wrap gap-2">
        {items.map((label) => (
          <Chip key={label} onClick={() => go("fallos")}>
            {label}
          </Chip>
        ))}
      </div>
    );
  }

  return <p>{text}</p>;
}
