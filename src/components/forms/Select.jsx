import React from "react";

export default function Select({ label }) {
  return (
    <div>
      <label className="text-xs font-semibold text-slate-600">{label}</label>
      <select className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm">
        <option value="">Seleccionar</option>
        <option>Opción 1</option>
        <option>Opción 2</option>
      </select>
    </div>
  );
}
