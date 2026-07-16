# Series de Fourier — Tutor Interactivo

App educativa (Next.js App Router + React + Tailwind CSS + Recharts) que enseña,
paso a paso, la deducción de la serie de Fourier en senos de medio intervalo para
`f(x) = x` en `0 < x < π`, con un simulador interactivo y un tutor de IA (gpt-4o-mini).

## Stack

- **Next.js 16** (App Router) + React 19 + TypeScript
- **Tailwind CSS v4** — diseño "Liquid Glass" (glassmorphism estilo iOS)
- **Recharts** — gráfica interactiva f(x) original vs. aproximación de Fourier
- **KaTeX / react-katex** — renderizado de las fórmulas matemáticas
- **OpenAI SDK** (`gpt-4o-mini`) — tutor de IA vía Route Handler

## Estructura

```
app/
  layout.tsx          # layout raíz, fuentes, metadata
  page.tsx             # ensambla tutorial + simulador + chat
  globals.css          # tema "Liquid Glass"
  api/chat/route.ts     # endpoint del tutor de IA (OpenAI)
components/
  GlassCard.tsx         # tarjeta de vidrio reutilizable
  MathTutorial.tsx      # deducción matemática paso a paso (KaTeX)
  ControlPanel.tsx       # sliders de N, intervalo y puntos
  FourierChart.tsx       # gráfica Recharts
  CoefficientsPanel.tsx   # tabla de coeficientes bₙ
  AIChatWidget.tsx        # chat flotante del tutor de IA
lib/
  fourier.ts             # matemática: bₙ, suma parcial, LaTeX, datos de la gráfica
```

## Desarrollo local

```bash
npm install
cp .env.example .env.local   # agrega tu OPENAI_API_KEY
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

| Variable          | Descripción                                   |
| ----------------- | ---------------------------------------------- |
| `OPENAI_API_KEY`  | Clave de la API de OpenAI para el tutor de IA. |

## Despliegue (GitHub + Vercel)

```bash
# 1. Inicializar y subir a GitHub
git add -A
git commit -m "Initial commit"
gh repo create <nombre-repo> --public --source=. --remote=origin --push

# 2. Instalar Vercel CLI y vincular el proyecto
npm i -g vercel
vercel link

# 3. Configurar la variable de entorno y desplegar a producción
vercel env add OPENAI_API_KEY production
vercel --prod
```
