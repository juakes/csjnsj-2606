/**
 * MisGuardados — sección del Home que muestra los favoritos del usuario
 * agrupados por tipo (fallos, sumarios, voces) con tabs.
 *
 * - Si no hay nada guardado, se muestra un estado vacío con instrucciones.
 * - Cada elemento puede abrirse (lleva a la página correspondiente) o
 *   quitarse con la "x". También hay un botón "Vaciar" por categoría.
 * - La sección se mantiene sincronizada en vivo con el hook useFavorites
 *   (cualquier acción en otras páginas se refleja al volver al Home).
 */
import { useMemo, useState } from "react";

import { useGo } from "../../hooks/useGo";
import {
  useFavorites,
  parseSumarioKey,
} from "../../hooks/useFavorites";
import { fallos, sumariosPorFallo } from "../../data/fallos";
import MateriaChip from "../MateriaChip";
import VozChip from "../VozChip";

function hydrateFallos(ids) {
  // Mantiene el orden de inserción (lo más reciente al final del array).
  // Se muestra en orden inverso para ver primero lo último guardado.
  const map = new Map(fallos.map((f) => [f.id, f]));
  return ids
    .map((id) => map.get(id))
    .filter(Boolean)
    .reverse();
}

function hydrateSumarios(keys) {
  const result = [];
  for (const key of keys) {
    const { falloId, sumarioId } = parseSumarioKey(key);
    const fallo = fallos.find((f) => f.id === falloId);
    if (!fallo) continue;
    const sumario = (sumariosPorFallo[falloId] || []).find(
      (s) => s.id === sumarioId
    );
    if (!sumario) continue;
    result.push({ key, fallo, sumario });
  }
  return result.reverse();
}

function RemoveButton({ onClick, label = "Quitar" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="ml-2 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#a1a8b3] transition hover:bg-[#fdecec] hover:text-[#c03434]"
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>
  );
}

function Tab({ active, onClick, label, count }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-[13px] font-medium transition ${
        active
          ? "border-[#0072bb] bg-[#0072bb] text-white"
          : "border-slate-200 bg-white text-slate-600 hover:border-[#0072bb] hover:text-[#0072bb]"
      }`}
    >
      {label}{" "}
      <span className={active ? "text-white/75" : "text-slate-400"}>
        {count}
      </span>
    </button>
  );
}

function FalloItem({ fallo, onOpen, onRemove }) {
  return (
    <article className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-slate-200 hover:bg-white hover:shadow-sm">
      <div className="min-w-0 flex-1">
        <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[12px] text-slate-500">
          <MateriaChip>{fallo.materia}</MateriaChip>
          <span className="text-slate-300">·</span>
          <span>{fallo.fecha}</span>
          {fallo.cita && (
            <>
              <span className="text-slate-300">·</span>
              <span>{fallo.cita}</span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => onOpen(fallo.id)}
          className="block text-left text-[14px] font-medium leading-snug text-slate-900 transition hover:text-[#0072bb] hover:underline"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {fallo.causa}
        </button>
      </div>
      <RemoveButton onClick={onRemove} label="Quitar de guardados" />
    </article>
  );
}

function SumarioItem({ entry, onOpenFallo, onRemove }) {
  const { fallo, sumario } = entry;
  return (
    <article className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-slate-200 hover:bg-white hover:shadow-sm">
      <div className="min-w-0 flex-1">
        <p
          className="text-[13px] leading-6 text-slate-700"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {sumario.texto || sumario.titulo}
        </p>
        <button
          type="button"
          onClick={() => onOpenFallo(fallo.id)}
          className="mt-2 block text-left text-[12px] font-medium text-[#0072bb] transition hover:underline"
        >
          {fallo.causa}
        </button>
        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500">
          <span>{fallo.expediente}</span>
          <span>{fallo.fecha}</span>
          {fallo.cita && <span>{fallo.cita}</span>}
        </div>
      </div>
      <RemoveButton onClick={onRemove} label="Quitar sumario de guardados" />
    </article>
  );
}

function VozItem({ voz, onOpen, onRemove }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 transition hover:border-slate-200 hover:bg-white hover:shadow-sm">
      <VozChip onClick={() => onOpen(voz)}>{voz}</VozChip>
      <button
        type="button"
        onClick={() => onOpen(voz)}
        className="flex-1 text-left text-[12px] text-slate-500 transition hover:text-[#0072bb] hover:underline"
      >
        Ver sumarios →
      </button>
      <RemoveButton onClick={onRemove} label="Quitar voz de guardados" />
    </div>
  );
}

export default function MisGuardados() {
  const go = useGo();
  const { favorites, remove, clearKind, count } = useFavorites();
  const [activeTab, setActiveTab] = useState("fallo");

  const fallosGuardados = useMemo(
    () => hydrateFallos(favorites.fallo || []),
    [favorites.fallo]
  );
  const sumariosGuardados = useMemo(
    () => hydrateSumarios(favorites.sumario || []),
    [favorites.sumario]
  );
  const vocesGuardadas = useMemo(
    () => [...(favorites.voz || [])].reverse(),
    [favorites.voz]
  );

  const total = count();

  if (total === 0) {
    return null;
  }

  const tabs = [
    { key: "fallo", label: "Fallos", count: fallosGuardados.length },
    { key: "sumario", label: "Sumarios", count: sumariosGuardados.length },
    { key: "voz", label: "Voces", count: vocesGuardadas.length },
  ];

  // Si la tab activa quedó vacía (porque borraron todo en esa categoría),
  // saltamos a la primera tab con contenido.
  let visibleTab = activeTab;
  const activeHasItems = tabs.find((t) => t.key === activeTab)?.count > 0;
  if (!activeHasItems) {
    visibleTab = tabs.find((t) => t.count > 0)?.key || "fallo";
  }

  return (
    <section className="mx-auto mt-12 max-w-6xl px-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-[22px] font-semibold text-[#0072bb]">
            Mis elementos guardados
          </h2>
          <p className="mt-1 text-[13px] text-slate-500">
            {total} elemento{total === 1 ? "" : "s"} guardado{total === 1 ? "" : "s"} en este navegador
          </p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {tabs.map((t) => (
          <Tab
            key={t.key}
            active={visibleTab === t.key}
            onClick={() => setActiveTab(t.key)}
            label={t.label}
            count={t.count}
          />
        ))}
        {tabs.find((t) => t.key === visibleTab)?.count > 0 && (
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  `¿Quitar todos los ${
                    visibleTab === "fallo"
                      ? "fallos"
                      : visibleTab === "sumario"
                      ? "sumarios"
                      : "voces"
                  } guardados?`
                )
              ) {
                clearKind(visibleTab);
              }
            }}
            className="ml-auto text-[12px] text-slate-400 underline underline-offset-2 transition hover:text-slate-600"
          >
            Vaciar esta categoría
          </button>
        )}
      </div>

      {visibleTab === "fallo" && (
        <div className="grid gap-3 sm:grid-cols-2">
          {fallosGuardados.map((f) => (
            <FalloItem
              key={f.id}
              fallo={f}
              onOpen={(id) => go(`fallo/${id}`)}
              onRemove={() => remove("fallo", f.id)}
            />
          ))}
        </div>
      )}

      {visibleTab === "sumario" && (
        <div className="grid gap-3">
          {sumariosGuardados.map((entry) => (
            <SumarioItem
              key={entry.key}
              entry={entry}
              onOpenFallo={(id) => go(`fallo/${id}`)}
              onRemove={() => remove("sumario", entry.key)}
            />
          ))}
        </div>
      )}

      {visibleTab === "voz" && (
        <div className="grid gap-2 sm:grid-cols-2">
          {vocesGuardadas.map((voz) => (
            <VozItem
              key={voz}
              voz={voz}
              onOpen={(v) => go("sumarios", { voice: v })}
              onRemove={() => remove("voz", voz)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
