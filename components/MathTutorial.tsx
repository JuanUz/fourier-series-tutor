"use client";

import { BlockMath, InlineMath } from "react-katex";
import GlassCard from "./GlassCard";
import { partialSumLatex } from "@/lib/fourier";

const steps = [
  {
    title: "1. Planteamiento del problema",
    body: (
      <>
        <p className="text-white/70 mb-3">
          Se busca representar la función <InlineMath math="f(x) = x" /> en el
          intervalo <InlineMath math="0 < x < \pi" /> mediante una{" "}
          <strong className="text-white">serie de Fourier en senos de medio intervalo</strong>{" "}
          (desarrollo impar).
        </p>
        <BlockMath math="f(x) = x, \qquad 0 < x < \pi" />
      </>
    ),
  },
  {
    title: "2. Fórmula de los coeficientes bₙ",
    body: (
      <>
        <p className="text-white/70 mb-3">
          Para un desarrollo en senos de medio intervalo, los coeficientes se
          obtienen de:
        </p>
        <BlockMath math="b_n = \frac{2}{\pi} \int_{0}^{\pi} x \sin(nx)\, dx" />
      </>
    ),
  },
  {
    title: "3. Integración por partes",
    body: (
      <>
        <p className="text-white/70 mb-3">
          Se aplica integración por partes con{" "}
          <InlineMath math="u = x" />, <InlineMath math="dv = \sin(nx)dx" />,
          de donde <InlineMath math="du = dx" /> y{" "}
          <InlineMath math="v = -\frac{\cos(nx)}{n}" />:
        </p>
        <BlockMath math="\int x \sin(nx)\,dx = -\frac{x\cos(nx)}{n} + \int \frac{\cos(nx)}{n}\,dx = -\frac{x\cos(nx)}{n} + \frac{\sin(nx)}{n^2}" />
        <p className="text-white/70 mb-3">Evaluando entre 0 y π:</p>
        <BlockMath math="\left[-\frac{x\cos(nx)}{n} + \frac{\sin(nx)}{n^2}\right]_0^{\pi} = -\frac{\pi \cos(n\pi)}{n}" />
        <p className="text-white/70 mb-3">
          Como <InlineMath math="\cos(n\pi) = (-1)^n" />, el resultado de la
          integral es:
        </p>
        <BlockMath math="\int_{0}^{\pi} x \sin(nx)\,dx = \frac{\pi (-1)^{n+1}}{n}" />
      </>
    ),
  },
  {
    title: "4. Coeficiente final",
    body: (
      <>
        <p className="text-white/70 mb-3">
          Sustituyendo en la fórmula de <InlineMath math="b_n" />:
        </p>
        <BlockMath math="b_n = \frac{2}{\pi} \cdot \frac{\pi (-1)^{n+1}}{n} = \frac{2(-1)^{n+1}}{n}" />
      </>
    ),
  },
  {
    title: "5. Serie de Fourier resultante",
    body: (
      <>
        <p className="text-white/70 mb-3">
          La representación en serie de senos de <InlineMath math="f(x) = x" />{" "}
          queda:
        </p>
        <BlockMath math="f(x) = \sum_{n=1}^{\infty} \frac{2(-1)^{n+1}}{n} \sin(nx) = 2\sin(x) - \sin(2x) + \frac{2}{3}\sin(3x) - \frac{1}{2}\sin(4x) + \cdots" />
      </>
    ),
  },
];

const approximations = [3, 5, 10];

export default function MathTutorial() {
  return (
    <GlassCard strong className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Deducción paso a paso
        </h2>
        <p className="text-white/60 mt-1">
          Series de Fourier en senos de medio intervalo aplicada a{" "}
          <InlineMath math="f(x) = x" />.
        </p>
      </div>

      <div className="space-y-6">
        {steps.map((step) => (
          <div
            key={step.title}
            className="glass rounded-2xl p-5 border-white/10"
          >
            <h3 className="text-lg font-medium text-blue-200 mb-2">
              {step.title}
            </h3>
            {step.body}
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-medium text-purple-200 mb-3">
          Aproximaciones con distinto número de términos
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {approximations.map((N) => (
            <div key={N} className="glass rounded-2xl p-4 border-white/10">
              <p className="text-sm text-white/50 mb-2">
                Suma parcial con N = {N}
              </p>
              <div className="overflow-x-auto">
                <BlockMath math={`S_{${N}}(x) = ${partialSumLatex(N)}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
