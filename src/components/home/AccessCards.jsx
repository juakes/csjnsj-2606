import React from "react";
import { accessCardsHome } from "../../data/homeData";
import { fallos } from "../../data/fallos";
import { useGo } from "../../hooks/useGo";

function getMostRecentFecha() {
  return [...fallos].sort((a, b) => {
    const parse = (f) => { const [d,m,y] = (f.fecha||"").split("/").map(Number); return new Date(y,m-1,d); };
    return parse(b) - parse(a);
  })[0]?.fecha || null;
}

const latestFecha = getMostRecentFecha();

const ICONS = {
  "Recurso Extraordinario": (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  "Colección Fallos": (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  "Acuerdos y últimos fallos": (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
};

export default function AccessCards({ onNavigate = () => {} }) {
  const go = useGo();
  return (
    <section className="mx-auto mt-6 max-w-6xl px-6">
      <div className="grid gap-3 md:grid-cols-3">
        {accessCardsHome.map(([title, text]) => (
          <button
            key={title}
            type="button"
            onClick={() => {
              if (title === "Acuerdos y últimos fallos" && latestFecha) {
                go("fallos", { fecha: latestFecha });
              } else {
                onNavigate(title);
              }
            }}
            className="group access-card-home flex min-h-[156px] w-full cursor-pointer flex-col gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-7 text-left font-[inherit] text-[inherit] transition-[border-color,box-shadow] duration-150 ease-in-out"
          >
            <span className="access-card-icon block text-slate-400 transition-colors duration-150">
              {ICONS[title]}
            </span>

            <div>
              <div className="text-[16px] font-semibold leading-6 text-slate-800">
                {title}
              </div>
              <div className="mt-2 text-[14px] leading-[22px] text-slate-500">
                {text}
              </div>
            </div>

            <div className="access-card-cta mt-auto flex items-center gap-1.5 text-[12px] font-semibold leading-4 text-slate-300 transition-colors duration-150">
              Ver más
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
