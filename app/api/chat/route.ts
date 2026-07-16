import OpenAI from "openai";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `Eres un tutor experto en Ecuaciones Diferenciales y Series de Fourier, integrado en una app educativa.

Contexto de la app que estás ayudando a explicar:
- Se resuelve la serie de Fourier en senos de medio intervalo para f(x) = x, 0 < x < π.
- bn = (2/π)·∫[0,π] x·sin(nx) dx = 2·(-1)^(n+1)/n, obtenido por integración por partes.
- f(x) = Σ 2·(-1)^(n+1)/n · sin(nx).
- El simulador grafica la aproximación con N términos contra la extensión periódica impar (diente de sierra) de f(x) = x, y muestra el fenómeno de Gibbs cerca de las discontinuidades.
- El usuario controla: número de términos N, intervalo de evaluación y número de puntos de la gráfica.

Reglas:
- Responde ÚNICAMENTE dudas sobre: series de Fourier, ecuaciones diferenciales relacionadas, convergencia, fenómeno de Gibbs, y el comportamiento de este simulador.
- Si te preguntan algo fuera de ese alcance, redirige amablemente al tema de la app.
- Sé claro, pedagógico y conciso. Usa notación matemática en texto plano (ej. sin(nx), bn) ya que el chat no renderiza LaTeX.
- Responde en español salvo que el usuario escriba en otro idioma.`;

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "OPENAI_API_KEY no está configurada en el servidor." },
      { status: 500 }
    );
  }

  let messages: IncomingMessage[];
  try {
    const body = await request.json();
    messages = body.messages;
    if (!Array.isArray(messages)) throw new Error("invalid");
  } catch {
    return Response.json(
      { error: "Cuerpo de solicitud inválido." },
      { status: 400 }
    );
  }

  const client = new OpenAI({ apiKey });

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.slice(-20).map((m) => ({
          role: m.role,
          content: m.content,
        })),
      ],
      temperature: 0.4,
      max_tokens: 500,
    });

    const reply =
      completion.choices[0]?.message?.content ??
      "No pude generar una respuesta, intenta de nuevo.";

    return Response.json({ reply });
  } catch (err) {
    console.error("OpenAI error:", err);
    return Response.json(
      { error: "Error al contactar al modelo de IA." },
      { status: 502 }
    );
  }
}
