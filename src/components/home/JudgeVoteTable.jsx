import React from "react";

export default function JudgeVoteTable({ current, historical }) {
  const Row = ({ name, separator = false }) => (
    <tr className={separator ? "border-t border-slate-200" : ""}>
      <td className="py-1.5 pr-3 text-sm text-slate-700">{name}</td>
      <td className="py-1.5 text-center"><input type="checkbox" className="accent-[#0072bb]" /></td>
      <td className="py-1.5 text-center"><input type="checkbox" className="accent-[#0072bb]" /></td>
      <td className="py-1.5 text-center"><input type="checkbox" className="accent-[#0072bb]" /></td>
    </tr>
  );

  return (
    <div className="overflow-auto">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-200 text-xs text-slate-600">
            <th className="pb-2 font-semibold">Ministro</th>
            <th className="pb-2 text-center font-semibold">Voto (mayoría)</th>
            <th className="pb-2 text-center font-semibold">Disidencia</th>
            <th className="pb-2 text-center font-semibold">Todos sus votos</th>
          </tr>
        </thead>
        <tbody>
          {current.map((m) => <Row key={m} name={m} />)}
          {historical.map((m, i) => <Row key={m} name={m} separator={i === 0} />)}
          <Row name="Conjueces" separator />
        </tbody>
      </table>
    </div>
  );
}
