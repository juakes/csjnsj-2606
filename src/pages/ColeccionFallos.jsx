import React, { useState } from "react";
import { useGo } from "../hooks/useGo";
import SharedHeader from "../components/Header";
import SharedBreadcrumb from "../components/Breadcrumb";



const COLECCION_EXTRA_LINKS = [
  ["Preguntas frecuentes", "notas"],
  ["Justicia.ar", "home"],
  ["X", "notas"],
  ["Instagram", "notas"],
];

const fallosDestacados = [
  {
    id: "calabro",
    titulo: "Cómputo de los años de servicio hasta la fecha de retiro y no de la cesantía",
    causa: "Calabró, Edgardo Roberto c/ Caja Ret. Jub. y Pens. de la Policía Federal s/ Personal militar y civil",
    cita: "CSJN 2026:2536",
  },
  {
    id: "vicentin",
    titulo: "Impuesto a las ganancias: exportaciones realizadas a sujetos vinculados",
    causa: "Vicentin S.A.I.C. c/ Estado Nacional - Poder Ejecutivo s/ Civil y comercial - varios",
    cita: "Fallos: 346:86",
  },
  {
    id: "torrico",
    titulo: "Migraciones: plazo para cancelar la residencia",
    causa: "Torrico Alvarado, José Antonio c/ EN - M Interior OP y V - DNM s/ Recurso directo DNM",
    cita: "Fallos: 349:412",
  },
];

function Page({ children }) {
  return (
    <div className="min-h-screen bg-white font-[Arial] text-[#222]">
      <SharedHeader extraLinks={COLECCION_EXTRA_LINKS} />
      <div className="mx-auto max-w-[1100px] px-6 py-6">
        <SharedBreadcrumb
          trail={[{ label: "Decisiones", route: "home" }, { label: "Sentencias", route: "home" }]}
          current={{ label: "Colección Fallos" }}
          maxWidth="max-w-[1100px]"
        />
        {children}
      </div>
    </div>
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

function Chip({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer rounded-md border border-[#d9d9d9] bg-[#fafafa] px-2.5 py-1 text-[12px] text-[#555] transition-colors hover:border-[#2459d3] hover:bg-[#f8fbff]"
    >
      {children}
    </button>
  );
}

function ActionButton({ children, onClick, primary = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        primary
          ? "cursor-pointer rounded-lg bg-[#0b76e0] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#095ec0]"
          : "cursor-pointer rounded-md border border-[#d9d9d9] bg-white px-3 py-1.5 text-[12px] text-[#444] hover:border-[#2459d3] hover:bg-[#f8fbff]"
      }
    >
      {children}
    </button>
  );
}

export default function ColeccionFallos() {
  const go = useGo();
  const [anio, setAnio] = useState("2026");
  const [tomo, setTomo] = useState("349");

  const anios = ["2026", "2025", "2024", "2023", "2022", "2021", "2015", "2000", "1984", "1955", "1900", "1863"];

  const tomos = {
    2026: ["349"],
    2025: ["348"],
    2024: ["347"],
    2023: ["346"],
    2022: ["345"],
    2021: ["344"],
    2015: ["338"],
    2000: ["323"],
    1984: ["306"],
    1955: ["238"],
    1900: ["99"],
    1863: ["1"],
  };

  const currentTomos = tomos[anio] || [tomo];

  function openFallo(id) {
    go("fallo", { id });
  }

  return (
    <Page>
      <BackButton>Volver</BackButton>

      <section className="mb-8 border-b border-[#e5e5e5] pb-7">
        <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777]">
          Colección histórica
        </div>
        <h1 className="text-[34px] font-semibold text-[#0072bb]">Colección Fallos</h1>
        <p className="mt-3 max-w-[760px] text-[15px] leading-6 text-[#555]">
          La colección oficial de sentencias de la Corte Suprema desde 1863 hasta la actualidad.
        </p>
      </section>

      <section className="mb-8 rounded-xl border border-[#d9d9d9] bg-[#fcfcfc] p-7">
        <h2 className="mb-5 text-[20px] font-semibold text-[#0072bb]">Consultar un tomo</h2>
        <div className="grid gap-4 md:grid-cols-[1fr_1fr_140px]">
          <div>
            <label className="mb-1 block text-[12px] font-semibold uppercase text-[#666]">Año</label>
            <select
              value={anio}
              onChange={(e) => {
                const nextAnio = e.target.value;
                setAnio(nextAnio);
                setTomo((tomos[nextAnio] || [""])[0]);
              }}
              className="h-[40px] w-full border border-[#d9d9d9] bg-white px-3 text-[13px]"
            >
              {anios.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold uppercase text-[#666]">Tomo</label>
            <select
              value={tomo}
              onChange={(e) => setTomo(e.target.value)}
              className="h-[40px] w-full border border-[#d9d9d9] bg-white px-3 text-[13px]"
            >
              {currentTomos.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <ActionButton primary onClick={() => go("pdf", { tomo, anio })}>
              Ver tomo
            </ActionButton>
          </div>
        </div>
      </section>

      <main className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <section className="rounded-xl border border-[#e0e0e0] bg-white p-5">
            <h2 className="mb-4 text-[18px] font-semibold text-[#0072bb]">Últimos tomos publicados</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                { t: "349", a: "2026" },
                { t: "348", a: "2025" },
                { t: "347", a: "2024" },
              ].map((x) => (
                <button
                  key={x.t}
                  type="button"
                  onClick={() => {
                    setAnio(x.a);
                    setTomo(x.t);
                  }}
                  className="rounded-lg border border-[#e5e5e5] bg-[#fcfcfc] p-4 text-left hover:bg-[#f8fbff]"
                >
                  <div className="text-[18px] font-semibold text-[#0072bb]">Tomo {x.t}</div>
                  <div className="text-[13px] text-[#666]">Año {x.a}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#e0e0e0] bg-white p-5">
            <h2 className="mb-4 text-[18px] font-semibold text-[#0072bb]">Explorar por períodos</h2>
            <div className="flex flex-wrap gap-2">
              {["1863–1900", "1901–1955", "1956–1983", "1984–2000", "2001–2015", "2016–Actualidad"].map((p) => (
                <Chip key={p} onClick={() => go("fallos", { periodo: p })}>
                  {p}
                </Chip>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#e0e0e0] bg-white p-5">
            <h2 className="mb-4 text-[18px] font-semibold text-[#0072bb]">Fallos destacados de la colección</h2>
            <div className="space-y-3">
              {fallosDestacados.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => openFallo(f.id)}
                  className="block w-full rounded-lg border border-[#eeeeee] bg-[#fcfcfc] p-4 text-left hover:bg-[#f8fbff]"
                >
                  <div className="text-[15px] font-semibold text-[#0072bb]">{f.titulo}</div>
                  <div className="mt-1 text-[13px] leading-5 text-[#555]">{f.causa}</div>
                  <div className="mt-2 text-[12px] text-[#777]">{f.cita}</div>
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <button
            type="button"
            onClick={() => go("historia-coleccion")}
            className="block w-full rounded-xl border border-[#d8e6f3] bg-[#f7fbff] p-5 text-left transition hover:bg-[#eef7ff] hover:shadow-sm"
          >
            <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777]">
              Nota de jurisprudencia
            </div>
            <h2 className="text-[20px] font-semibold leading-snug text-[#0072bb]">
              Historia de la colección “Fallos de la Corte Suprema de Justicia”
            </h2>
            <p className="mt-3 text-[14px] leading-6 text-[#444]">
              La publicación de los fallos fue pensada desde los orígenes del Tribunal como una herramienta esencial para transformar las sentencias en jurisprudencia y hacer pública la labor de la Corte.
            </p>
          </button>

          <section className="rounded-xl border border-[#e0e0e0] bg-white p-5">
            <h2 className="mb-3 text-[18px] font-semibold text-[#0072bb]">Accesos de la colección</h2>
            <div className="space-y-2">
              <ActionButton onClick={() => go("pdf", { tomo, anio })}>Abrir tomo seleccionado</ActionButton>
              <ActionButton onClick={() => go("fallos", { tomo, anio })}>Buscar fallos del tomo</ActionButton>
              <ActionButton onClick={() => go("historia-coleccion")}>Leer historia de la colección</ActionButton>
            </div>
          </section>
        </aside>
      </main>
    </Page>
  );
}
