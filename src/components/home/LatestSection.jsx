import React, { useState } from "react";

import Chip from "../Chip";
import VozChip from "../VozChip";
import { fallos } from "../../data/fallos";

const MATERIAS_DESTACADAS = ["Todas", "Administrativo", "Previsional", "Civil", "Penal"];

const OTRAS_MATERIAS = [
  "Aeronautico/Maritimo",
  "Ambiental",
  "Comercial",
  "Competencia",
  "Administrativo",
  "Consumo",
  "Derechos Humanos",
  "Electoral",
  "Honorarios",
  "Internacional Privado",
  "Internacional Publico",
  "Laboral",
  "Procesal",
  "Recurso Extraordinario",
  "Salud",
  "Tributario/Aduanero",
];

export default function LatestSection({
  onNavigate = () => {},
  onOpenFallo = () => {},
  onFilterFallo = () => {},
  onOpenSumarios = () => {},
}) {
  const [materiaActiva, setMateriaActiva] = useState("Todas");
  const [otraMateria, setOtraMateria] = useState("");
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !email.includes("@")) {
      setNewsletterStatus("error");
      return;
    }

    setNewsletterStatus("success");
  };

  const parseFecha = (f) => {
    const [d, m, y] = String(f.fecha || "").split("/");
    return y && m && d ? new Date(+y, +m - 1, +d) : new Date(0);
  };

  const fallosFiltrados = (
    materiaActiva === "Todas"
      ? fallos.filter((f) => f.destacado)
      : fallos.filter((f) => f.destacado && f.materia === materiaActiva)
  ).sort((a, b) => parseFecha(b) - parseFecha(a)).slice(0, 4);

  return (
    <section className="mx-auto mt-12 max-w-6xl px-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-[22px] font-semibold text-[#0072bb]">
            Novedades
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("", { target: "fallos", soloConResena: true, sort: "fecha" })}
          className="shrink-0 text-sm font-semibold text-[#0072bb] hover:underline"
        >
          Ver todas →
        </button>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {MATERIAS_DESTACADAS.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMateriaActiva(m);
              setOtraMateria("");
            }}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
              materiaActiva === m
                ? "border-[#0072bb] bg-[#0072bb] text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-[#0072bb] hover:text-[#0072bb]"
            }`}
          >
            {m}
          </button>
        ))}

        <select
          value={otraMateria}
          onChange={(e) => {
            const value = e.target.value;
            setOtraMateria(value);
            if (value) setMateriaActiva(value);
          }}
          className={`h-[35px] w-[148px] rounded-full border bg-white px-3 pr-7 text-sm font-medium outline-none transition-all ${
            otraMateria
              ? "border-[#0072bb] text-[#0072bb]"
              : "border-slate-200 text-slate-600 hover:border-[#0072bb] hover:text-[#0072bb]"
          }`}
        >
          <option value="">Otras materias</option>
          {OTRAS_MATERIAS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {fallosFiltrados.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {fallosFiltrados.map((f) => (
            <article
              key={f.id}
              className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-[#cfe1f3] hover:shadow-sm overflow-hidden"
            >
              <div className="mt-1 w-1 shrink-0 rounded-full bg-[#0072bb] opacity-35" />

              <div className="flex min-w-0 flex-col">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onFilterFallo({ materia: f.materia, soloConResena: true })}
                    className="rounded-full border border-[#cfe1f3] bg-[#f4faff] px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.01em] text-[#0060a8] transition hover:border-[#0072bb] hover:bg-[#e8f2fc] hover:text-[#0072bb]"
                  >
                    {f.materia}
                  </button>
                  <span className="text-slate-300">·</span>
                  <button
                    type="button"
                    onClick={() => onFilterFallo({ fecha: f.fecha, soloConResena: true })}
                    className="text-xs text-slate-400 transition hover:text-[#0072bb] hover:underline"
                  >
                    {f.fecha}
                  </button>
                </div>

                <h3
                  className="mt-3 text-[18px] font-semibold leading-[1.32] text-slate-900"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onOpenFallo(f.id, "resena")}
                    className="text-left transition hover:text-[#0072bb] hover:underline"
                  >
                    {f.titulo}
                  </button>
                </h3>

                <p className="mt-3 text-[13px] leading-6 text-slate-500">
                  <button
                    type="button"
                    onClick={() => onOpenFallo(f.id)}
                    className="text-left transition hover:text-[#0072bb] hover:underline"
                  >
                    {f.causa}
                  </button>
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {f.voces.slice(0, 2).map((v) => (
                      <VozChip key={v} onClick={() => onOpenSumarios({ voice: v })}>
                        {v}
                      </VozChip>
                    ))}
                  </div>

                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-100 bg-slate-50 py-12 text-center text-sm text-slate-400">
          No hay reseñas disponibles para esta materia.
        </div>
      )}

      <div
        className={`mt-5 rounded-2xl border border-[#cfe1f3] bg-[#f4faff] px-6 py-4 transition-all duration-200 ${
          newsletterOpen ? "shadow-sm" : ""
        }`}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#0072bb]">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>

            <div>
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-800">Boletín de novedades — </span>
                Recibir por correo las Novedades del Acuerdo
              </p>

              {newsletterStatus === "success" && (
                <p className="mt-1 text-xs font-medium text-[#0072bb]">
                  Solicitud registrada. Te enviaremos la confirmación al correo indicado.
                </p>
              )}
            </div>
          </div>

          {!newsletterOpen ? (
            <button
              type="button"
              onClick={() => {
                setNewsletterOpen(true);
                setNewsletterStatus("idle");
              }}
              className="shrink-0 rounded-lg border border-[#0072bb] px-4 py-2 text-sm font-semibold text-[#0072bb] transition hover:bg-[#0072bb] hover:text-white"
            >
              Suscribirse
            </button>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex w-full flex-col gap-2 md:w-auto md:min-w-[360px] md:flex-row md:items-center"
            >
              <div className="min-w-0 flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (newsletterStatus !== "idle") setNewsletterStatus("idle");
                  }}
                  autoFocus
                  placeholder="Correo electrónico"
                  className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-[#0072bb] focus:ring-2 focus:ring-[#0072bb]/10 ${
                    newsletterStatus === "error" ? "border-red-300" : "border-[#cfe1f3]"
                  }`}
                />
                {newsletterStatus === "error" && (
                  <p className="mt-1 text-xs text-red-500">
                    Ingresá un correo válido para continuar.
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="rounded-lg bg-[#0072bb] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#005ea6]"
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNewsletterOpen(false);
                    setEmail("");
                    setNewsletterStatus("idle");
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-500 transition hover:border-slate-300 hover:text-slate-700"
                  aria-label="Cancelar suscripción"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
