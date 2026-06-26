import React from "react";

import { useGo } from "../hooks/useGo";
import Header from "../components/Header";
import Breadcrumb from "../components/Breadcrumb";
import HomeSearchBox from "../components/home/HomeSearchBoxV2/index";
import AccessCards from "../components/home/AccessCards";
import LatestSection from "../components/home/LatestSection";
import MisGuardados from "../components/home/MisGuardados";
import NotesSection from "../components/home/NotesSection";

export default function Home() {
  const go = useGo();
  function handleNavigate(value, nextState = {}) {
    const { target, query: stateQuery, ...state } = nextState || {};
    const text = String(stateQuery || value || "");

    if (text === "Colección Fallos") {
      go("coleccion-fallos");
      return;
    }

    if (target === "sumarios") {
      go("sumarios", state);
      return;
    }

    if (target === "fallos") {
      go("fallos", { query: text, ...state });
      return;
    }

    go("search", { query: text, ...state });
  }

  function handleOpenFallo(id, panel) {
    go("fallo", { id, ...(panel ? { panel } : {}) });
  }

  function handleFilterFallo(filterState) {
    go("fallos", filterState);
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Header />
      <Breadcrumb trail={[]} current={{ label: "Inicio" }} />
      <HomeSearchBox onNavigate={handleNavigate} />
      <AccessCards onNavigate={handleNavigate} />
      <LatestSection
  onNavigate={handleNavigate}
  onOpenFallo={handleOpenFallo}
  onFilterFallo={handleFilterFallo}
  onOpenSumarios={(state) => go("sumarios", state)}
/>
      <MisGuardados />
      <NotesSection onNavigate={handleNavigate} />
    </div>
  );
}