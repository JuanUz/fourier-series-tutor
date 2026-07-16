"use client";

import { useState, useRef, useEffect } from "react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "¡Hola! Soy tu tutor de Series de Fourier. Pregúntame sobre la deducción de los coeficientes, el fenómeno de Gibbs, la convergencia de la serie o cualquier duda de este simulador.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, open]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "No se pudo contactar al tutor de IA.");
      }

      const data = await res.json();
      setMessages([
        ...nextMessages,
        { role: "assistant", content: data.reply as string },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 glass-strong rounded-full w-14 h-14 flex items-center justify-center text-2xl shadow-2xl hover:scale-105 transition-transform"
        aria-label={open ? "Cerrar tutor de IA" : "Abrir tutor de IA"}
      >
        {open ? "✕" : "🧠"}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[min(24rem,calc(100vw-3rem))] h-[32rem] glass-strong rounded-3xl flex flex-col overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h3 className="font-semibold text-white">Tutor IA · Series de Fourier</h3>
            <p className="text-xs text-white/50">Impulsado por gpt-4o-mini</p>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`rounded-2xl px-4 py-2 text-sm max-w-[85%] whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-blue-500/30 text-white"
                      : "bg-white/8 text-white/85"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl px-4 py-2 text-sm bg-white/8 text-white/50">
                  Pensando…
                </div>
              </div>
            )}
            {error && (
              <div className="rounded-2xl px-4 py-2 text-sm bg-red-500/20 text-red-200">
                {error}
              </div>
            )}
          </div>

          <div className="p-3 border-t border-white/10 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Pregunta sobre la serie…"
              className="flex-1 rounded-full bg-white/5 border border-white/10 px-4 py-2 text-sm text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="rounded-full bg-gradient-to-br from-blue-500 to-purple-500 w-10 h-10 flex items-center justify-center disabled:opacity-50"
              aria-label="Enviar"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
