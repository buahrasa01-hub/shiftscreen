import { useState } from "react";
import { createLibrary, defineComponent, useRenderNode } from "@openuidev/react-lang";
import { z } from "zod/v4";

const kids = z.array(z.any()).optional();

const Screen = defineComponent({
  name: "Screen",
  description: "Root operational screen for a small shop. Children are the exact widgets the answer needs.",
  props: z.object({ title: z.string(), subtitle: z.string(), children: kids }),
  component: ({ props }) => {
    const renderNode = useRenderNode();
    return (
      <div className="screen">
        <div className="screen-head">
          <div><h2>{props.title}</h2><p>{props.subtitle}</p></div>
          <span className="live-dot">LIVE</span>
        </div>
        {(props.children ?? []).map((c: any, i: number) => <div key={i}>{renderNode(c)}</div>)}
      </div>
    );
  },
});

const Verdict = defineComponent({
  name: "Verdict",
  description: "One-line decision with severity tone: good, warn, or bad.",
  props: z.object({ text: z.string(), tone: z.enum(["good", "warn", "bad"]) }),
  component: ({ props }) => <div className={`verdict ${props.tone}`}>{props.tone === "good" ? "✓" : props.tone === "warn" ? "!" : "✕"} {props.text}</div>,
});

const Metric = defineComponent({
  name: "Metric",
  description: "KPI tile with label, value and delta.",
  props: z.object({ label: z.string(), value: z.string(), delta: z.string() }),
  component: ({ props }) => (
    <div className="metric"><span>{props.label}</span><strong>{props.value}</strong><em className={props.delta.startsWith("-") ? "down" : "up"}>{props.delta}</em></div>
  ),
});

const MetricRow = defineComponent({
  name: "MetricRow",
  description: "Row of Metric tiles.",
  props: z.object({ children: kids }),
  component: ({ props }) => {
    const renderNode = useRenderNode();
    return <div className="metric-row">{(props.children ?? []).map((c: any, i: number) => <div key={i}>{renderNode(c)}</div>)}</div>;
  },
});

const BarChart = defineComponent({
  name: "BarChart",
  description: "7-day bar chart. values are percentages 0-100, labels short day names.",
  props: z.object({ title: z.string(), values: z.array(z.number()), labels: z.array(z.string()) }),
  component: ({ props }) => (
    <div className="card"><h3>{props.title}</h3><div className="bars">
      {props.values.map((v, i) => (
        <div className="bar-wrap" key={i}><div className="bar" style={{ height: `${Math.max(6, v)}%` }} title={`${v}`} /><span>{props.labels[i]}</span></div>
      ))}
    </div></div>
  ),
});

const StockRow = defineComponent({
  name: "StockRow",
  description: "Inventory row with days-left and a reorder stepper the owner can tap.",
  props: z.object({ item: z.string(), left: z.number(), days: z.number(), suggest: z.number(), unit: z.string() }),
  component: ({ props }) => {
    const [qty, setQty] = useState(props.suggest);
    return (
      <div className="stock-row">
        <div><strong>{props.item}</strong><span className={props.days <= 2 ? "danger" : ""}>{props.left} {props.unit} left · ~{props.days} days</span></div>
        <div className="stepper">
          <button onClick={() => setQty(Math.max(0, qty - 1))}>−</button><b>{qty}</b>
          <button onClick={() => setQty(qty + 1)}>+</button>
        </div>
      </div>
    );
  },
});

const PriceCalc = defineComponent({
  name: "PriceCalc",
  description: "Bundle price calculator: cost in IDR, margin slider, live selling price.",
  props: z.object({ label: z.string(), cost: z.number(), margin: z.number() }),
  component: ({ props }) => {
    const [m, setM] = useState(props.margin);
    const price = Math.round((props.cost * (1 + m / 100)) / 500) * 500;
    return (
      <div className="card"><h3>{props.label}</h3>
        <div className="price-line"><span>Cost Rp{props.cost.toLocaleString("id-ID")}</span><strong>Rp{price.toLocaleString("id-ID")}</strong></div>
        <label className="slider-label">Margin {m}%<input type="range" min={5} max={80} value={m} onChange={(e) => setM(+e.target.value)} /></label>
        <p className="hint">Rounded to the nearest Rp500 — the price a customer actually pays.</p>
      </div>
    );
  },
});

const Checklist = defineComponent({
  name: "Checklist",
  description: "Tappable action checklist.",
  props: z.object({ title: z.string(), items: z.array(z.string()) }),
  component: ({ props }) => {
    const [done, setDone] = useState<boolean[]>(props.items.map(() => false));
    return (
      <div className="card"><h3>{props.title} <span className="count">{done.filter(Boolean).length}/{props.items.length}</span></h3>
        {props.items.map((it, i) => (
          <label className={`check ${done[i] ? "done" : ""}`} key={i}>
            <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((d, j) => (j === i ? !d : d)))} />{it}
          </label>
        ))}
      </div>
    );
  },
});

const Decision = defineComponent({
  name: "Decision",
  description: "Two-option decision with a recommended option and reasons.",
  props: z.object({ question: z.string(), optionA: z.string(), optionB: z.string(), recommend: z.string(), why: z.string() }),
  component: ({ props }) => {
    const [pick, setPick] = useState<string | null>(null);
    return (
      <div className="card"><h3>{props.question}</h3>
        <div className="decision-row">
          {[props.optionA, props.optionB].map((o) => (
            <button key={o} className={`decision ${pick === o ? "picked" : ""} ${props.recommend === o ? "rec" : ""}`} onClick={() => setPick(o)}>
              {o}{props.recommend === o && <span>recommended</span>}
            </button>
          ))}
        </div>
        <p className="hint">{pick ? `You picked: ${pick}. ` : ""}{props.why}</p>
      </div>
    );
  },
});

const Note = defineComponent({
  name: "Note",
  description: "Short explanatory note.",
  props: z.object({ text: z.string() }),
  component: ({ props }) => <p className="note">{props.text}</p>,
});

export const library = createLibrary({
  root: "Screen",
  components: [Screen, Verdict, Metric, MetricRow, BarChart, StockRow, PriceCalc, Checklist, Decision, Note],
});
