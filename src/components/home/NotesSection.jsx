import React from "react";
import { notesHome } from "../../data/homeData";

export default function NotesSection({ onNavigate }) {
  return (
    <section className="mx-auto mt-12 max-w-6xl px-6 pb-16">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="text-xl font-semibold text-[#0072bb]">
          Notas y suplementos
        </h2>
        <button
          type="button"
          onClick={() => onNavigate("Notas")}
          className="hidden text-sm font-semibold text-[#0072bb] hover:underline md:block"
        >
          Ver todos →
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {notesHome.map(([title, year]) => (
          <button
            key={title}
            type="button"
            onClick={() => onNavigate(`Notas | ${title}`)}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:shadow-md"
          >
            <div className="flex h-28 items-center justify-center rounded-xl bg-slate-100 text-xs text-slate-400">
              Tapa PDF
            </div>
            <div className="mt-4 text-sm font-semibold text-[#0072bb]">
              {title}
            </div>
            <div className="mt-1 text-xs text-slate-500">{year}</div>
          </button>
        ))}
      </div>
    </section>
  );
}
