import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import Page from "../components/Page";
import Chip from "../components/Chip";
import MateriaChip from "../components/MateriaChip";
import VozChip from "../components/VozChip";
import FavoriteButton from "../components/FavoriteButton";
import { useGo } from "../hooks/useGo";
import { buildSumarioKey } from "../hooks/useFavorites";
import { searchUniversal } from "../utils/searchUniversal";
import { buscarPublicaciones } from "../data/publicaciones";
import PublicacionesRelacionadas from "../components/PublicacionesRelacionadas";

function ResultCount({ children }) {
  return <span className="text-[12px] text-[#8a94a6]">{children}</span>;
}

function SectionCard({ title, count, action, children }) {
  if (!count) return null;

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e3e7ec] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#edf0f3] bg-[#f8fafc] px-5 py-3">
        <div className="flex items-center gap-2">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.07em] text-[#667085]">
            {title}
          </h2>
          <ResultCount>{count} resultado{count === 1 ? "" : "s"}</ResultCount>
        </div>
        {action}
      </div>
      <div className="divide-y divide-[#eef1f4]">{children}</div>
    </section>
  );
}

function SearchTabs({ active, setActive, counts }) {
  const tabs = [
    ["todos", "Todos", counts.total],
    ["fallos", "Fallos", counts.fallos],
    ["resenas", "Reseñas", counts.resenas],
    ["sumarios", "Sumarios", counts.sumarios],

  ];

  return (
    <div className="mb-5 flex flex-wrap gap-2">
      {tabs.map(([key, label, count]) => (
        <button
          key={key}
          type="button"
          onClick={() => setActive(key)}
          className={`rounded-full border px-3 py-1.5 text-[13px] transition ${
            active === key
              ? "border-[#0072bb] bg-[#0072bb] text-white"
              : "border-[#d8e7f5] bg-white text-[#185fa5] hover:border-[#9fc5ea] hover:bg-[#f7fbff]"
          }`}
        >
          {label} <span className={active === key ? "text-white/75" : "text-[#8a94a6]"}>{count}</span>
        </button>
      ))}
    </div>
  );
}

function FalloResult({ fallo }) {
  const go = useGo();

  return (
    <article className="px-5 py-4 transition hover:bg-[#fbfdff]">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-[12px] text-[#7b8190]">
        <span>{fallo.fecha}</span>
        <span className="text-[#c7c7c7]">·</span>
        <MateriaChip onClick={() => go("fallos", { materia: fallo.materia })}>{fallo.materia}</MateriaChip>
        {fallo.estado && (
          <>
            <span className="text-[#c7c7c7]">·</span>
            <Chip onClick={() => go("fallos", { estado: fallo.estado })}>{fallo.estado}</Chip>
          </>
        )}
        <span className="ml-auto">
          <FavoriteButton kind="fallo" id={fallo.id} />
        </span>
      </div>

      <button
        type="button"
        onClick={() => go(`fallo/${fallo.id}`)}
        className="block text-left text-[16px] font-normal leading-7 text-[#0072bb] hover:underline"
      >
        {fallo.causa || fallo.titulo}
      </button>

      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#777]">
        <span>{fallo.expediente}</span>
        <span>{fallo.cita}</span>
      </div>

      {fallo.resumen && <p className="mt-3 text-[13px] leading-6 text-[#4b5563]">{fallo.resumen}</p>}
    </article>
  );
}

function SumarioResult({ sumario }) {
  const go = useGo();
  const voces = (sumario.voces || []).slice(0, 3);
  const sumarioKey = buildSumarioKey(sumario.fallo?.id, sumario.id);

  return (
    <article className="px-5 py-4 transition hover:bg-[#fbfdff]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {voces.map((voz) => (
            <VozChip key={voz} onClick={() => go("sumarios", { voice: voz })}>
              {voz}
            </VozChip>
          ))}
        </div>
        <FavoriteButton kind="sumario" id={sumarioKey} />
      </div>

      <p className="text-[14px] leading-7 text-[#2f3640]">{sumario.texto || sumario.titulo}</p>

      <div className="mt-3">
        <button
          type="button"
          onClick={() => go(`fallo/${sumario.fallo.id}`)}
          className="text-left text-[13px] font-normal leading-5 text-[#0072bb] hover:underline"
        >
          {sumario.fallo?.causa}
        </button>
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#777]">
          <span>{sumario.fallo?.expediente}</span>
          <span>{sumario.fallo?.fecha}</span>
          <span>{sumario.fallo?.cita}</span>
        </div>
      </div>
    </article>
  );
}

function ResenaResult({ resena }) {
  const go = useGo();
  const voces = (resena.voces || []).slice(0, 3);

  return (
    <article className="px-5 py-4 transition hover:bg-[#fbfdff]">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-[12px] text-[#7b8190]">
        <span>{resena.fallo?.fecha}</span>
        {resena.fallo?.materia && (
          <>
            <span className="text-[#c7c7c7]">·</span>
            <MateriaChip onClick={() => go("fallos", { materia: resena.fallo.materia })}>
              {resena.fallo.materia}
            </MateriaChip>
          </>
        )}
        <span className="text-[#c7c7c7]">·</span>
        <span className="rounded-full border border-[#d8e7f5] bg-[#f7fbff] px-2 py-0.5 text-[11px] font-medium text-[#185fa5]">
          Reseña
        </span>
        <span className="ml-auto">
          <FavoriteButton kind="fallo" id={resena.fallo?.id} />
        </span>
      </div>

      <button
        type="button"
        onClick={() => go(`resena/${resena.fallo.id}`)}
        className="block text-left text-[16px] font-normal leading-7 text-[#0072bb] hover:underline"
      >
        {resena.titulo}
      </button>

      {resena.texto && (
        <p className="mt-2 text-[13px] leading-6 text-[#4b5563]">
          {resena.texto}
        </p>
      )}

      <div className="mt-3">
        <button
          type="button"
          onClick={() => go(`fallo/${resena.fallo.id}`)}
          className="text-left text-[13px] font-normal leading-5 text-[#0072bb] hover:underline"
        >
          {resena.fallo?.causa}
        </button>
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#777]">
          <span>{resena.fallo?.expediente}</span>
          <span>{resena.fallo?.cita}</span>
        </div>
      </div>

      {voces.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {voces.map((voz) => (
            <VozChip key={voz} onClick={() => go("sumarios", { voice: voz })}>
              {voz}
            </VozChip>
          ))}
        </div>
      )}
    </article>
  );
}

function VozResult({ voz }) {
  const go = useGo();

  return (
    <div className="flex w-full items-center gap-2 px-5 py-3 transition hover:bg-[#fbfdff]">
      <FavoriteButton kind="voz" id={voz.label} />
      <button
        type="button"
        onClick={() => go("sumarios", { voice: voz.label })}
        className="flex flex-1 items-center justify-between text-left"
      >
        <span className="text-[14px] text-[#185fa5]">{voz.label}</span>
        <span className="text-[12px] text-[#8a94a6]">Buscar sumarios →</span>
      </button>
    </div>
  );
}


function SaveSearchButton({ query }) {
  const [saved, setSaved] = useState(false);
  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }
  return (
    <button
      type="button"
      onClick={handleSave}
      title="Guardar búsqueda"
      className="flex items-center gap-1.5 rounded-full border border-[#d8e7f5] bg-white px-3 py-1 text-[12px] text-[#185fa5] transition hover:border-[#0072bb] hover:bg-[#f0f7ff]"
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill={saved ? "#e6a817" : "none"} stroke={saved ? "#e6a817" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
      </svg>
      {saved ? "Guardada" : "Guardar búsqueda"}
    </button>
  );
}

export default function SearchResults() {
  const go = useGo();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("query") || "";
  const [input, setInput] = useState(initialQuery);
  const [active, setActive] = useState("todos");

  const results = useMemo(() => searchUniversal(initialQuery), [initialQuery]);
  const publicaciones = useMemo(() => buscarPublicaciones(initialQuery), [initialQuery]);

  const counts = {
    fallos: results.fallos.length,
    resenas: results.resenas.length,
    sumarios: results.sumarios.length,
    total: results.total,
  };

  function submitSearch(event) {
    event?.preventDefault();
    const clean = input.trim();
    if (!clean) return;
    setSearchParams({ query: clean });
    setActive("todos");
  }

  const showFallos = active === "todos" || active === "fallos";
  const showResenas = active === "todos" || active === "resenas";
  const showSumarios = active === "todos" || active === "sumarios";

  return (
    <Page
      breadcrumb={{
        trail: [
          { label: "Decisiones", route: "home" },
          { label: "Sentencias", route: "home" },
        ],
        current: { label: "Búsqueda" },
      }}
    >
      <div className="mb-6">
        <p className="mb-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8a94a6]">
          Búsqueda unificada
        </p>
        <h1 className="text-[28px] font-normal leading-tight text-[#111827]">
          Resultados de búsqueda
        </h1>
        {initialQuery && (
          <div className="mt-2 flex items-center gap-2">
            <p className="text-[14px] text-[#667085]">
              Consulta: <span className="font-medium text-[#26384b]">“{initialQuery}”</span>
            </p>
            <SaveSearchButton query={initialQuery} />
          </div>
        )}
      </div>

      <form onSubmit={submitSearch} className="mb-4 flex overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition-shadow focus-within:border-[#0072bb] focus-within:shadow-md">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Buscar por autos, partes, expediente, cita, ID, texto libre o voces jurídicas"
          className="h-14 min-w-0 flex-1 bg-transparent px-5 text-base text-slate-800 outline-none placeholder:text-slate-400"
        />
        <button type="submit" className="flex h-14 items-center gap-2 bg-[#0072bb] px-6 text-white transition hover:bg-[#005ea6]">
          Buscar
        </button>
      </form>

      <SearchTabs active={active} setActive={setActive} counts={counts} />

      {!initialQuery && (
        <div className="rounded-2xl border border-[#e3e7ec] bg-white p-6 text-[14px] leading-7 text-[#667085] shadow-sm">
          Ingresá una búsqueda para consultar fallos, sumarios y voces jurídicas desde una sola página.
        </div>
      )}

      {initialQuery && results.total === 0 && (
        <div className="rounded-2xl border border-[#e3e7ec] bg-white p-6 text-[14px] leading-7 text-[#667085] shadow-sm">
          No encontramos coincidencias para “{initialQuery}”. Probá con autos, expediente, cita de Fallos o una voz jurídica.
        </div>
      )}

      <div className="flex gap-6 items-start">
        {/* Columna principal de resultados */}
        <div className="min-w-0 flex-1 space-y-5">

        {showFallos && (
          <SectionCard
            title="Fallos encontrados"
            count={results.fallos.length}
            action={
              results.fallos.length > 0 ? (
                <button
                  type="button"
                  onClick={() => go("fallos", { query: initialQuery })}
                  className="text-[12px] font-medium text-[#0072bb] hover:underline"
                >
                  Ver todos en Fallos
                </button>
              ) : null
            }
          >
            {results.fallos.map((fallo) => (
              <FalloResult key={fallo.id} fallo={fallo} />
            ))}
          </SectionCard>
        )}

        {showResenas && (
          <SectionCard
            title="Reseñas encontradas"
            count={results.resenas.length}
            action={
              results.resenas.length > 0 ? (
                <button
                  type="button"
                  onClick={() => go("fallos", { query: initialQuery, soloConResena: true })}
                  className="text-[12px] font-medium text-[#0072bb] hover:underline"
                >
                  Ver fallos con reseña
                </button>
              ) : null
            }
          >
            {results.resenas.map((resena) => (
              <ResenaResult key={resena.id} resena={resena} />
            ))}
          </SectionCard>
        )}

        {showSumarios && (
          <SectionCard
            title="Sumarios encontrados"
            count={results.sumarios.length}
            action={
              results.sumarios.length > 0 ? (
                <button
                  type="button"
                  onClick={() => go("sumarios", { textoLibre: initialQuery })}
                  className="text-[12px] font-medium text-[#0072bb] hover:underline"
                >
                  Ver todos en Sumarios
                </button>
              ) : null
            }
          >
            {results.sumarios.map((sumario) => (
              <SumarioResult key={`${sumario.fallo.id}-${sumario.id}`} sumario={sumario} />
            ))}
          </SectionCard>
        )}
        </div>

        {/* Sidebar derecho — solo si hay publicaciones */}
        {(publicaciones.notas.length > 0 || publicaciones.suplementos.length > 0) && (
          <aside className="hidden lg:block w-72 shrink-0 sticky top-6">
            <PublicacionesRelacionadas
              notas={publicaciones.notas}
              suplementos={publicaciones.suplementos}
            />
          </aside>
        )}
      </div>

      {/* Mobile: colapsable debajo de resultados */}
      {(publicaciones.notas.length > 0 || publicaciones.suplementos.length > 0) && (
        <div className="mt-5 lg:hidden">
          <PublicacionesRelacionadas
            notas={publicaciones.notas}
            suplementos={publicaciones.suplementos}
            collapsible
          />
        </div>
      )}
    </Page>
  );
}
