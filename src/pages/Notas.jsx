import React from "react";
import { useLocation } from "react-router-dom";

import { useGo } from "../hooks/useGo";
import Page from "../components/Page";
import ActionButton from "../components/ActionButton";

import { notas } from "../data/notas";

export default function Notas() {
  const location = useLocation();
  const state = location.state || {};
  const go = useGo();
  const selectedNota =
    notas.find((nota) => nota.id === state.nota) || null;

  return (
    <Page
      breadcrumb={{
        trail: [
          { label: "Decisiones", route: "home" },
          { label: "Sentencias", route: "home" },
        ],
        current: { label: "Notas y suplementos" },
      }}
    >
      <button
        type="button"
        onClick={() => go("home")}
        className="mb-6 cursor-pointer text-[13px] text-[#0072bb] hover:underline"
      >
        ← Volver
      </button>

      <section className="mb-8 border-b border-[#e5e5e5] pb-7">
        <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777]">
          Publicaciones temáticas
        </div>

        <h1 className="max-w-[900px] text-[34px] font-semibold leading-tight text-[#0072bb]">
          Notas y suplementos
        </h1>

        <p className="mt-3 max-w-[760px] text-[15px] leading-6 text-[#555]">
          Compilaciones, suplementos y publicaciones breves de jurisprudencia
          organizadas por tema, año y tipo de contenido.
        </p>
      </section>

      {selectedNota ? (
        <DetalleNota nota={selectedNota} />
      ) : (
        <ListadoNotas />
      )}
    </Page>
  );
}

function ListadoNotas({ go }) {
  return (
    <main className="grid gap-8 lg:grid-cols-[1fr_270px]">
      <section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {notas.map((nota) => (
            <article
              key={nota.id}
              className="rounded-xl border border-[#e0e0e0] bg-white p-5 shadow-sm"
            >
              <button
                type="button"
                onClick={() =>
                  go("notas", {
                    nota: nota.id,
                  })
                }
                className="mx-auto flex h-[210px] w-[150px] items-center justify-center border border-[#e0e0e0] bg-[#f5f5f5] text-[12px] text-[#777] hover:border-[#0072bb]"
              >
                Tapa PDF
              </button>

              <div className="mt-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777]">
                {nota.anio}
              </div>

              <h2 className="mt-1 text-[17px] font-semibold leading-snug">
                <button
                  type="button"
                  onClick={() =>
                    go("notas", {
                      nota: nota.id,
                    })
                  }
                  className="text-left text-[#0072bb] hover:underline"
                >
                  {nota.titulo}
                </button>
              </h2>

              <p className="mt-3 text-[14px] leading-6 text-[#444]">
                {nota.detalle}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <ActionButton
                  onClick={() =>
                    go("notas", {
                      nota: nota.id,
                    })
                  }
                >
                  Ver detalle
                </ActionButton>

                <ActionButton onClick={() => go("pdf")}>
                  PDF
                </ActionButton>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className="space-y-4">
        <div className="rounded-xl border border-[#e0e0e0] bg-[#fcfcfc] p-5">
          <h3 className="text-[16px] font-semibold text-[#0072bb]">
            Filtrar publicaciones
          </h3>

          <div className="mt-4 space-y-3">
            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold uppercase tracking-[0.02em] text-[#666]">
                Año
              </span>
              <select className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]">
                <option>Todos</option>
                <option>2026</option>
                <option>2025</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold uppercase tracking-[0.02em] text-[#666]">
                Tema
              </span>
              <select className="h-[38px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]">
                <option>Todos</option>
                <option>Administrativo</option>
                <option>Recurso extraordinario</option>
                <option>Derecho público</option>
              </select>
            </label>

            <div className="flex justify-end">
              <ActionButton primary>Buscar</ActionButton>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#e0e0e0] bg-white p-5">
          <h3 className="text-[16px] font-semibold text-[#0072bb]">
            Boletín de novedades
          </h3>

          <p className="mt-2 text-[13px] leading-6 text-[#555]">
            Recibí las novedades y suplementos de jurisprudencia.
          </p>

          <input
            type="email"
            placeholder="Correo electrónico"
            className="mt-4 h-[40px] w-full rounded-lg border border-[#d9d9d9] bg-white px-3 text-[13px]"
          />

          <div className="mt-4">
            <ActionButton>Suscribirse</ActionButton>
          </div>
        </div>
      </aside>
    </main>
  );
}

function DetalleNota({ go, nota }) {
  const otras = notas.filter((item) => item.id !== nota.id);

  return (
    <main className="grid gap-9 lg:grid-cols-[2fr_1fr]">
      <article className="rounded-xl border border-[#e0e0e0] bg-white p-7 shadow-sm md:p-9">
        <div className="mb-6 border-b border-[#eeeeee] pb-4">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777]">
            {nota.anio}
          </div>

          <h2 className="mt-1 text-[24px] font-semibold leading-snug text-[#0072bb]">
            {nota.titulo}
          </h2>
        </div>

        <div className="grid gap-7 md:grid-cols-[160px_1fr]">
          <div className="flex h-[220px] w-[150px] items-center justify-center border border-[#e0e0e0] bg-[#f5f5f5] text-[12px] text-[#777]">
            Tapa PDF
          </div>

          <div className="space-y-5 text-[15px] leading-8 text-[#333]">
            <p>{nota.detalle}</p>

            <p>
              Esta publicación reúne criterios jurisprudenciales y notas breves
              para facilitar la consulta temática de precedentes recientes.
            </p>

            <p>
              El material puede consultarse en línea o descargarse en formato
              PDF para su lectura y archivo.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <ActionButton primary onClick={() => go("pdf")}>
                Descargar PDF
              </ActionButton>

              <ActionButton onClick={() => go("notas")}>
                Ver todas las publicaciones
              </ActionButton>
            </div>
          </div>
        </div>
      </article>

      <aside className="space-y-4">
        <div className="rounded-xl border border-[#e0e0e0] bg-[#fcfcfc] p-5">
          <h3 className="text-[16px] font-semibold text-[#0072bb]">
            Otras publicaciones
          </h3>

          <div className="mt-4 space-y-3">
            {otras.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() =>
                  go("notas", {
                    nota: item.id,
                  })
                }
                className="block w-full rounded-lg border border-[#e5e5e5] bg-white p-3 text-left hover:border-[#0072bb] hover:bg-[#f8fbff]"
              >
                <div className="text-[12px] text-[#777]">{item.anio}</div>
                <div className="mt-1 text-[13px] font-semibold text-[#0072bb]">
                  {item.titulo}
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </main>
  );
}
