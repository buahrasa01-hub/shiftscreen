# 🔥 ShiftScreen

**Don't chat with your shop. Tap the screen it needs.**

Built for **Burn The Chat — the OpenUI Buildathon** (Application track).

Millions of micro-shops run their whole business inside chat threads. Ask an AI
"why did sales drop?" and you get a wall of text. ShiftScreen answers with the
exact operational screen the owner needs — rendered live from streaming
[OpenUI Lang](https://openui.com), with working steppers, sliders, checklists
and decision buttons. No paragraph to read. Just tap.

## Four screens, one library

| Ask | Screen you get |
|---|---|
| "Why did sales drop?" | Diagnosis: verdict, KPI tiles, 7-day chart, today's checklist |
| "What runs out first?" | Reorder plan with tappable quantity steppers |
| "Price this bundle" | Margin slider → live price, rounded to what customers pay |
| "Customer wants a refund" | Decision card: replace vs refund, with the math |

Every screen is composed from a 10-component OpenUI library
(`Screen, Verdict, Metric, MetricRow, BarChart, StockRow, PriceCalc, Checklist, Decision, Note`)
defined with Zod schemas in `src/library.tsx`. The model-facing system prompt is
generated from that same library (`library.prompt(...)`) — copy it from the app.

## How it works

1. Owner asks (chip or free text).
2. A planner emits OpenUI Lang, line by line.
3. `@openuidev/react-lang`'s `<Renderer>` streams it into a phone-shaped screen —
   each line materialises as it arrives, forward references included.
4. The owner taps: adjusts reorder quantities, drags margin, ticks the checklist.
5. One tap copies a WhatsApp-ready summary for staff/suppliers.

The demo ships a deterministic local planner so anyone can try it with **no API
key**. Swap `src/scenarios.ts` for a live model call using the generated system
prompt and the same screens stream from a real LLM.

## Run it

```bash
npm install
npm run dev
```

## Why OpenUI Lang

A screen like the reorder plan is 7 lines of Lang vs ~3× the characters as
equivalent JSON, and it renders progressively instead of breaking on a missing
bracket. The app shows the live Lang next to the screen so judges can watch
text become interface.
