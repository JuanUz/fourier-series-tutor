"use client";

import { useMemo, useState } from "react";
import GlassCard from "@/components/GlassCard";
import MathTutorial from "@/components/MathTutorial";
import ControlPanel, { SimulatorParams } from "@/components/ControlPanel";
import FourierChart from "@/components/FourierChart";
import CoefficientsPanel from "@/components/CoefficientsPanel";
import AIChatWidget from "@/components/AIChatWidget";
import { generateChartData } from "@/lib/fourier";

export default function Home() {
  const [params, setParams] = useState<SimulatorParams>({
    terms: 5,
    intervalStart: -2 * Math.PI,
    intervalEnd: 2 * Math.PI,
    points: 400,
  });

  const chartData = useMemo(
    () =>
      generateChartData(
        params.intervalStart,
        params.intervalEnd,
        params.points,
        params.terms
      ),
    [params]
  );

  return (
    <main className="flex-1 px-4 py-10 sm:px-8 lg:px-16 max-w-[1400px] mx-auto w-full">
      <header className="mb-10 text-center">
        <span className="inline-block px-4 py-1 rounded-full glass text-xs font-medium tracking-wide text-blue-200 mb-4">
          Ecuaciones Diferenciales · Series de Fourier
        </span>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Serie de Fourier en senos para{" "}
          <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
            f(x) = x
          </span>
        </h1>
        <p className="text-white/50 mt-3 max-w-2xl mx-auto">
          Tutorial paso a paso y simulador interactivo, con un tutor de IA
          disponible en todo momento.
        </p>
      </header>

      <section className="mb-8">
        <MathTutorial />
      </section>

      <section className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <ControlPanel params={params} onChange={setParams} />

        <GlassCard strong className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Simulación en tiempo real
            </h2>
            <p className="text-white/50 text-sm mt-1">
              f(x) = x (extensión periódica) contra la aproximación de Fourier
              con N = {params.terms} términos.
            </p>
          </div>
          <FourierChart data={chartData} />
          <CoefficientsPanel terms={params.terms} />
        </GlassCard>
      </section>

      <AIChatWidget />
    </main>
  );
}
