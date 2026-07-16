"use client";

import GlassCard from "./GlassCard";

export interface SimulatorParams {
  terms: number;
  intervalStart: number;
  intervalEnd: number;
  points: number;
}

const PRESET_INTERVALS: { label: string; start: number; end: number }[] = [
  { label: "-2π a 2π", start: -2 * Math.PI, end: 2 * Math.PI },
  { label: "-π a π", start: -Math.PI, end: Math.PI },
  { label: "0 a π (dominio original)", start: 0, end: Math.PI },
];

export default function ControlPanel({
  params,
  onChange,
}: {
  params: SimulatorParams;
  onChange: (params: SimulatorParams) => void;
}) {
  return (
    <GlassCard strong className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white">Panel de control</h2>
        <p className="text-white/50 text-sm mt-1">
          Ajusta la simulación en tiempo real.
        </p>
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-white/80">
            Número de términos (N)
          </label>
          <span className="text-blue-300 font-mono font-semibold">
            {params.terms}
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={50}
          step={1}
          value={params.terms}
          onChange={(e) =>
            onChange({ ...params, terms: Number(e.target.value) })
          }
          className="ios-slider w-full"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-white/80 mb-2 block">
          Intervalo de evaluación
        </label>
        <div className="flex flex-wrap gap-2 mb-3">
          {PRESET_INTERVALS.map((preset) => (
            <button
              key={preset.label}
              onClick={() =>
                onChange({
                  ...params,
                  intervalStart: preset.start,
                  intervalEnd: preset.end,
                })
              }
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                params.intervalStart === preset.start &&
                params.intervalEnd === preset.end
                  ? "bg-blue-500/30 border-blue-300/50 text-white"
                  : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="text-xs text-white/50">Desde</span>
            <input
              type="number"
              step={0.1}
              value={Number(params.intervalStart.toFixed(3))}
              onChange={(e) =>
                onChange({
                  ...params,
                  intervalStart: Number(e.target.value),
                })
              }
              className="w-full mt-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            />
          </div>
          <div>
            <span className="text-xs text-white/50">Hasta</span>
            <input
              type="number"
              step={0.1}
              value={Number(params.intervalEnd.toFixed(3))}
              onChange={(e) =>
                onChange({
                  ...params,
                  intervalEnd: Number(e.target.value),
                })
              }
              className="w-full mt-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            />
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-white/80">
            Puntos de la gráfica
          </label>
          <span className="text-purple-300 font-mono font-semibold">
            {params.points}
          </span>
        </div>
        <input
          type="range"
          min={50}
          max={1000}
          step={10}
          value={params.points}
          onChange={(e) =>
            onChange({ ...params, points: Number(e.target.value) })
          }
          className="ios-slider w-full"
        />
      </div>
    </GlassCard>
  );
}
