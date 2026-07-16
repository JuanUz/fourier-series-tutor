"use client";

import { InlineMath } from "react-katex";
import { coefficientTable } from "@/lib/fourier";

export default function CoefficientsPanel({ terms }: { terms: number }) {
  const rows = coefficientTable(Math.min(terms, 25));
  const truncated = terms > 25;

  return (
    <div>
      <h3 className="text-lg font-medium text-white mb-3">
        Coeficientes <InlineMath math="b_n" /> calculados (N = {terms})
      </h3>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white/5 text-white/60">
              <th className="px-4 py-2 text-left font-medium">n</th>
              <th className="px-4 py-2 text-left font-medium">bₙ</th>
              <th className="px-4 py-2 text-left font-medium">Término</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.n}
                className={i % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent"}
              >
                <td className="px-4 py-2 text-white/70 font-mono">{row.n}</td>
                <td className="px-4 py-2 text-blue-200 font-mono">
                  {row.bn.toFixed(5)}
                </td>
                <td className="px-4 py-2 text-white/60 font-mono">
                  {row.plain}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {truncated && (
        <p className="text-xs text-white/40 mt-2">
          Mostrando los primeros 25 coeficientes de {terms}.
        </p>
      )}
    </div>
  );
}
