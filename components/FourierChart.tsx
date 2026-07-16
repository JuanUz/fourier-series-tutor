"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";
import { ChartPoint } from "@/lib/fourier";

export default function FourierChart({ data }: { data: ChartPoint[] }) {
  return (
    <div className="h-[380px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis
            dataKey="x"
            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }}
            stroke="rgba(255,255,255,0.15)"
            tickFormatter={(v) => v.toFixed(1)}
          />
          <YAxis
            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }}
            stroke="rgba(255,255,255,0.15)"
          />
          <ReferenceLine y={0} stroke="rgba(255,255,255,0.2)" />
          <Tooltip
            contentStyle={{
              background: "rgba(10,10,20,0.85)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "1rem",
              backdropFilter: "blur(10px)",
              color: "#eef1ff",
            }}
            labelFormatter={(v) => `x = ${Number(v).toFixed(3)}`}
            formatter={(value) => Number(value).toFixed(4)}
          />
          <Legend wrapperStyle={{ color: "rgba(255,255,255,0.7)" }} />
          <Line
            type="monotone"
            dataKey="original"
            name="f(x) = x (extensión periódica)"
            stroke="#38bdf8"
            strokeWidth={2}
            dot={false}
            strokeDasharray="6 4"
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="approx"
            name="Aproximación de Fourier"
            stroke="#a35bff"
            strokeWidth={2.5}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
