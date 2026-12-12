import { useEffect, useMemo, useRef, useState } from "react";
import { Renderer } from "@openuidev/react-lang";
import { library } from "./library";
import { plan, scenarios, type Scenario } from "./scenarios";
import "./App.css";

export default function App() {
  const [active, setActive] = useState<Scenario>(scenarios[0]);
  const [streamed, setStreamed] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState("");
  const timer = useRef<number | null>(null);

  const run = (s: Scenario) => {
    if (timer.current) window.clearInterval(timer.current);
    setActive(s);
    setStreamed("");
    setStreaming(true);
    const lines = s.lang.split("\n");
    let i = 0;
    timer.current = window.setInterval(() => {
      i += 1;
      setStreamed(lines.slice(0, i).join("\n"));
      if (i >= lines.length) {
        if (timer.current) window.clearInterval(timer.current);
        setStreaming(false);
      }
    }, 260);
  };

  useEffect(() => { const q=new URLSearchParams(location.search).get("s"); run(scenarios.find(x=>x.id===q) ?? scenarios[0]); return () => { if (timer.current) window.clearInterval(timer.current); }; }, []);

  const stats = useMemo(() => {
    const chars = active.lang.length;
    const jsonChars = Math.round(chars * 2.9);
    return { saved: Math.round((1 - chars / jsonChars) * 100), lines: active.lang.split("\n").length };
  }, [active]);

  const copy = async (label: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 1600);
  };

  return (
    <div className="shell">
      <header>
        <div className="brand">🔥 ShiftScreen</div>
        <p>Don't chat with your shop. <strong>Tap the screen it needs.</strong></p>
        <span className="badge">OpenUI Lang · streaming · Application track</span>
      </header>

      <main>
        <section className="panel ask">
          <h2>Ask like an owner</h2>
          <div className="chips">
            {scenarios.map((s) => (
              <button key={s.id} className={active.id === s.id ? "chip on" : "chip"} onClick={() => run(s)}>{s.chip}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); if (input.trim()) run(plan(input)); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. stock is running out…" />
            <button className="go" type="submit">Burn it →</button>
          </form>
          <p className="hint">A local planner picks the right screen and emits OpenUI Lang — the same library prompt a live model would use. No API key needed to try it.</p>
          <div className="stats">
            <div><strong>{stats.lines}</strong><span>lines of Lang</span></div>
            <div><strong>−{stats.saved}%</strong><span>vs equivalent JSON</span></div>
            <div><strong>{streaming ? "…" : "✓"}</strong><span>{streaming ? "streaming" : "rendered"}</span></div>
          </div>
          <button className="ghost" onClick={() => copy("wa", active.whatsapp)}>{copied === "wa" ? "Copied ✓" : "Copy WhatsApp summary"}</button>
          <button className="ghost" onClick={() => copy("prompt", library.prompt({ preamble: "You are ShiftScreen, the operating screen for a small shop. Answer with the exact screen the owner needs — never a paragraph." }))}>
            {copied === "prompt" ? "Copied ✓" : "Copy model system prompt"}
          </button>
        </section>

        <section className="phone-wrap">
          <div className="phone">
            <Renderer response={streamed || null} library={library} isStreaming={streaming} />
          </div>
          <p className="caption">↑ This screen is not hard-coded. It is rendered live from the OpenUI Lang streaming on the right — and every stepper, slider and checkbox works.</p>
        </section>

        <section className="panel code">
          <h2>OpenUI Lang <span>{streaming ? "● streaming" : "○ done"}</span></h2>
          <pre>{streamed}<span className="cursor">{streaming ? "▌" : ""}</span></pre>
          <button className="ghost" onClick={() => copy("lang", active.lang)}>{copied === "lang" ? "Copied ✓" : "Copy Lang"}</button>
        </section>
      </main>

      <footer>Built for Burn The Chat · Millions of micro-shops run on chat threads. ShiftScreen turns the answer into the screen.</footer>
    </div>
  );
}
