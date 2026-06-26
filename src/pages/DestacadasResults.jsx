import React, { useMemo, useState } from "react";

import { useSearchParams } from "react-router-dom";
import { useGo } from "../hooks/useGo";
import Page from "../components/Page";
import FilterCard from "../components/FilterCard";
import Field from "../components/Field";
import Chip from "../components/Chip";
import MateriaChip from "../components/MateriaChip";
import ActionButton from "../components/ActionButton";

import { fallos } from "../data/fallos";
import { materias } from "../data/constants";

export default function DestacadasResults() {
  const go = useGo();
  const [searchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const materia = searchParams.get("materia") || "Administrativo";
  const periodo = searchParams.get("periodo") || null;

  const rows = useMemo(() => {
    return fallos.filter(
      (f) =>
        f.destacado &&
        (f.materia === materia || materia === "Administrativo")
    );
  }, [materia]);

  function openFallo(id) {
    go("fallo", { id });
  }

  function openResena(id) {
    go("fallo", { id, panel: "resena" });
  }

  const chips = [
    {
      type: "Materia",
      label: materia,
      onClick: () => go("destacadas"),
    },
    ...(periodo
      ? [
          {
            type: "Período",
            label: periodo,
            onClick: () => go("destacadas", { materia }),
          },
        ]
      : []),
  ];

  const filters = (
    <FilterCard title="Filtrar" onClear={() => go("destacadas")}>
      <Field label="Materia">
        <select
          onChange={(e) =>
            go("destacadas", {
              materia: e.target.value,
            })
          }
          value={materia}
          className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
        >
          {materias.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </Field>

      <Field label="Alcance">
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => go("destacadas", { materia })}
            className="w-full rounded-lg border border-[#0072bb] bg-[#eef7ff] px-3 py-2 text-left text-[12px] font-semibold text-[#0072bb]"
          >
            Solo sentencias destacadas
          </button>

          <button
            type="button"
            onClick={() =>
              go("fallos", {
                materia,
                mode: "materia",
                from: "destacadas",
              })
            }
            className="w-full rounded-lg border border-[#d9d9d9] bg-white px-3 py-2 text-left text-[12px] text-[#444] hover:border-[#0072bb] hover:bg-[#f8fbff]"
          >
            Todos los fallos de la materia
          </button>
        </div>
      </Field>

      <Field label="Período">
        <div className="flex flex-wrap gap-2">
          {["6 meses", "12 meses", "3 años"].map((x) => (
            <Chip
              key={x}
              active={periodo === x}
              onClick={() =>
                go("destacadas", {
                  materia,
                  periodo: x,
                })
              }
            >
              {x}
            </Chip>
          ))}
        </div>
      </Field>

      <Field label="Fecha">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="date"
            className="h-[38px] rounded-lg border border-[#d9d9d9] px-3 text-[13px]"
          />
          <input
            type="date"
            className="h-[38px] rounded-lg border border-[#d9d9d9] px-3 text-[13px]"
          />
        </div>
      </Field>

      <div className="flex justify-end">
        <ActionButton
          primary
          onClick={() =>
            go("destacadas", {
              materia,
              periodo,
            })
          }
        >
          Buscar
        </ActionButton>
      </div>
    </FilterCard>
  );

  return (
    <Page
      breadcrumb={{
        trail: [
          { label: "Decisiones", route: "home" },
          { label: "Sentencias", route: "home" },
        ],
        current: { label: "Sentencias destacadas" },
      }}
    >
      <BackButton>Volver</BackButton>

      <SearchHeader
        eyebrow="Consulta de jurisprudencia"
        title="Sentencias destacadas | Resultados de búsqueda"
        description="Selección editorial de precedentes relevantes organizados por materia."
        chips={chips}
        count={`${rows.length} resultados destacados encontrados`}
        extra={
          <div className="mt-5 rounded-xl border border-[#d8e6f3] bg-[#f7fbff] p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-[14px] font-semibold text-[#222]">
                  Alcance de la búsqueda
                </div>
                <p className="mt-1 text-[13px] leading-5 text-[#555]">
                  Estás viendo solo sentencias destacadas. También podés ampliar
                  la búsqueda a todos los fallos de la materia seleccionada.
                </p>
              </div>

              <ActionButton
                onClick={() =>
                  go("fallos", {
                    materia,
                    mode: "materia",
                    from: "destacadas",
                  })
                }
              >
                Buscar en todos los fallos del fuero administrativo
              </ActionButton>
            </div>
          </div>
        }
      />

      <ActiveChipsBar
        chips={chips}
        count={`${rows.length} resultados destacados encontrados`}
        onFilter={() => setMobileFiltersOpen(true)}
      />

      <MobileFiltersPanel
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
      >
        {filters}
      </MobileFiltersPanel>

      <main className="grid gap-6 lg:grid-cols-[270px_1fr]">
        <aside className="hidden lg:block">{filters}</aside>

        <div className="space-y-4">
          {rows.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-[#e0e0e0] bg-white p-5 shadow-sm"
            >
              <button
                type="button"
                onClick={() =>
                  go("fallos", {
                    date: item.fecha,
                  })
                }
                className="text-[12px] text-[#0072bb] hover:underline"
              >
                {item.fecha}
              </button>

              <h3 className="mt-1 text-[18px] font-semibold">
                <button
                  type="button"
                  onClick={() => openResena(item.id)}
                  className="text-left text-[#0072bb] hover:underline"
                >
                  {item.titulo}
                </button>
              </h3>

              <button
                type="button"
                onClick={() => openFallo(item.id)}
                className="mt-1 block text-left text-[13px] text-[#555] hover:text-[#0072bb] hover:underline"
              >
                {item.causa}
              </button>

              <p className="mt-3 text-[14px] leading-6 text-[#333]">
                {item.resumen}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <MateriaChip
                  onClick={() =>
                    go("destacadas", {
                      materia: item.materia,
                    })
                  }
                >
                  {item.materia}
                </MateriaChip>

                {item.voces.slice(0, 4).map((v) => (
                  <Chip
                    key={v}
                    onClick={() =>
                      go("sumarios", {
                        voice: v,
                      })
                    }
                  >
                    {v}
                  </Chip>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <ActionButton onClick={() => openResena(item.id)}>
                  Ver reseña
                </ActionButton>

                <ActionButton onClick={() => openFallo(item.id)}>
                  Fallo completo
                </ActionButton>

                <ActionButton
                  onClick={() => {
                    go("pdf", { id: item.id });
                  }}
                >
                  PDF
                </ActionButton>
              </div>
            </article>
          ))}
        </div>
      </main>
    </Page>
  );
}

function BackButton({ go, to = "home", children = "Volver" }) {
  return (
    <button
      type="button"
      onClick={() => go(to)}
      className="mb-6 cursor-pointer text-[13px] text-[#0072bb] hover:underline"
    >
      ← {children}
    </button>
  );
}

function SearchHeader({
  eyebrow,
  title,
  description,
  chips,
  count,
  extra,
}) {
  return (
    <section className="mb-8 border-b border-[#e5e5e5] pb-7">
      <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777]">
        {eyebrow}
      </div>

      <h1 className="max-w-[900px] text-[34px] font-semibold leading-tight text-[#0072bb]">
        {title}
      </h1>

      {description && (
        <p className="mt-3 max-w-[760px] text-[15px] leading-6 text-[#555]">
          {description}
        </p>
      )}

      <div className="mt-4 hidden flex-wrap items-center gap-3 md:flex">
        <span className="text-[13px] font-semibold text-[#555]">
          Filtros activos:
        </span>

        {chips?.map((chip) => (
          <div
            key={`${chip.type}-${chip.label}`}
            className="flex items-center gap-2"
          >
            <span className="text-[13px] text-[#555]">
              {chip.type ? `${chip.type}:` : ""}
            </span>

            <Chip active onClick={chip.onClick}>
              {chip.label} ×
            </Chip>
          </div>
        ))}

        <span className="text-[13px] text-[#666]">{count}</span>
      </div>

      {extra}
    </section>
  );
}

function ActiveChipsBar({ chips = [], count, onFilter }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-[#e5e5e5] bg-[#fcfcfc] p-3 lg:border-0 lg:bg-transparent lg:p-0">
      <span className="text-[13px] font-semibold text-[#555]">
        Filtros activos:
      </span>

      {chips.map((chip) => (
        <div
          key={`${chip.type}-${chip.label}`}
          className="flex items-center gap-2"
        >
          <span className="text-[13px] text-[#555]">
            {chip.type ? `${chip.type}:` : ""}
          </span>

          <Chip active onClick={chip.onClick}>
            {chip.label} ×
          </Chip>
        </div>
      ))}

      <span className="text-[13px] text-[#666]">{count}</span>

      {onFilter && (
        <button
          type="button"
          onClick={onFilter}
          className="ml-auto rounded-md border border-[#d9d9d9] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0072bb] hover:border-[#0072bb] lg:hidden"
        >
          Filtrar resultados
        </button>
      )}
    </div>
  );
}

function MobileFiltersPanel({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Cerrar filtros"
        onClick={onClose}
        className="absolute inset-0 bg-black/30"
      />

      <div className="absolute bottom-0 left-0 right-0 max-h-[86vh] overflow-auto rounded-t-2xl bg-white p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-[#0072bb]">
            Filtrar resultados
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-[22px] leading-none text-[#666]"
          >
            ×
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
