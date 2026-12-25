"use client";
import { FormEvent, useEffect, useRef, useState } from "react";

type Message = { role: "user" | "model"; text: string };

const starters = ["What can you build for me?", "How does the free demo work?", "Can I update it myself?","What is corlane?"];

const linkify = (text: string) =>
  text.split(/(https:\/\/[^\s)]*[^\s).,!?])/).map((part, i) =>
    i % 2 ? <a key={i} href={part} target="_blank" rel="noreferrer" className="break-all underline">{part}</a> : part
  );

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy, error]);

  function submit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  async function send(value: string) {
    const text = value.trim();
    if (!text || busy) return;
    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", body: JSON.stringify({ messages: next.slice(-9) }) });
      if (!res.ok) throw new Error();
      const { reply } = await res.json();
      setMessages([...next, { role: "model", text: reply }]);
    } catch {
      setMessages(messages);
      setInput(text);
      setError("The assistant is unavailable. Try again or message us on Instagram.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="pointer-events-none fixed right-4 bottom-4 z-30 flex flex-col items-end gap-3"
    >
      <div
        className={`pointer-events-auto flex h-[28rem] max-h-[70svh] w-[calc(100vw-2rem)] max-w-sm origin-bottom-right flex-col rounded-2xl border border-gold/30 bg-panel shadow-2xl transition-all duration-300 ${open ? "" : "invisible scale-95 opacity-0"}`}
      >
        <p className="border-b border-gold/20 p-4 font-serif text-xl text-gold">
          Ask Corlane
        </p>
        <div
          ref={list}
          className="flex-1 space-y-3 overflow-y-auto p-4 text-sm"
          aria-live="polite"
        >
          <p className="text-cream/70">
            Hi! What do you sell, and what would you like your website to do?
          </p>
          {messages.map((m, i) => (
            <p
              key={i}
              className={`w-fit max-w-[85%] animate-rise rounded-2xl px-4 py-2 whitespace-pre-wrap ${m.role === "user" ? "ml-auto bg-gold text-ink" : "bg-ink"}`}
            >
              {linkify(m.text)}
            </p>
          ))}
          {busy && <p className="animate-pulse text-cream/50">Typing…</p>}
          {error && <p className="text-red-300">{error}</p>}
          {messages.length === 0 &&
            !busy &&
            starters.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="block rounded-full border border-gold/40 px-4 py-2 text-left transition btn bg-ink-clr-gold"
              >
                {q}
              </button>
            ))}
        </div>
        <form
          onSubmit={submit}
          className="flex gap-2 border-t border-gold/20 p-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            aria-label="Your message"
            placeholder="Type your question"
            className="min-w-0 flex-1 rounded-full bg-ink px-4 text-base outline-none text-white focus:text-gold transition-default"
          />
          <button
            disabled={busy}
            className="btn bg-gold-clr-ink px-5 py-2 disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`btn pointer-events-auto shine-btn ${open ? "bg-ink-clr-gold" : "bg-gold-clr-ink"}`}
      >
        {open ? "Close chat" : "Chat with us"}
      </button>
    </div>
  );
}
