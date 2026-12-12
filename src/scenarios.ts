export interface Scenario {
  id: string;
  chip: string;
  prompt: string;
  keywords: string[];
  lang: string;
  whatsapp: string;
}

export const scenarios: Scenario[] = [
  {
    id: "sales",
    chip: "📉 Why did sales drop?",
    prompt: "Sales dropped this week. What happened and what do I do today?",
    keywords: ["sales", "drop", "revenue", "quiet", "sepi", "turun"],
    lang: `root = Screen("Sales diagnosis", "Warung Bu Sari · last 7 days", [v, m, chart, note, todo])
v = Verdict("Rain + one stockout caused 71% of the drop — not your prices.", "warn")
m = MetricRow([m1, m2, m3])
m1 = Metric("Revenue", "Rp4.82jt", "-18%")
m2 = Metric("Orders", "612", "-11%")
m3 = Metric("Avg basket", "Rp7.900", "-8%")
chart = BarChart("Daily revenue index", [82, 88, 61, 54, 58, 74, 79], ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])
note = Note("Wed–Fri rain cut foot traffic. Thu you also ran out of cooking oil at 11:00 — your #2 basket driver.")
todo = Checklist("Do today", ["Restock cooking oil before 09:00", "Push rain bundle: rice + eggs + oil", "WhatsApp 40 regulars the bundle price"])`,
    whatsapp: "Sales diagnosis: revenue Rp4.82jt (-18%). Cause: rain Wed–Fri + cooking-oil stockout Thu. Today: restock oil, launch rain bundle, message 40 regulars.",
  },
  {
    id: "stock",
    chip: "📦 What runs out first?",
    prompt: "Check my stock. What do I reorder and how much?",
    keywords: ["stock", "reorder", "inventory", "stok", "habis", "order"],
    lang: `root = Screen("Reorder plan", "Tap + / − to adjust quantities", [v, s1, s2, s3, s4, note])
v = Verdict("3 items run out within 2 days. Order before noon.", "bad")
s1 = StockRow("Cooking oil 1L", 14, 1, 48, "pcs")
s2 = StockRow("Eggs (tray of 30)", 9, 2, 30, "trays")
s3 = StockRow("Rice 5kg", 22, 4, 40, "bags")
s4 = StockRow("Instant noodles", 180, 9, 0, "pcs")
note = Note("Quantities = 7 days of cover at last week's sell rate, rounded to supplier pack sizes. Noodles: skip this cycle, cash stays free.")`,
    whatsapp: "Reorder before noon: cooking oil 48 pcs, eggs 30 trays, rice 40 bags. Noodles fine for 9 days — skip.",
  },
  {
    id: "price",
    chip: "🏷️ Price this bundle",
    prompt: "I want a rain-day bundle: rice, eggs, oil. What price?",
    keywords: ["price", "bundle", "margin", "harga", "paket", "promo"],
    lang: `root = Screen("Bundle pricing", "Rain-day bundle · drag the margin", [v, calc, m, note])
v = Verdict("Price it at Rp58.500 — under the Rp60k mental ceiling.", "good")
calc = PriceCalc("Rice 5kg + eggs 10 + oil 1L", 46200, 27)
m = MetricRow([m1, m2])
m1 = Metric("Profit / bundle", "Rp12.300", "+27%")
m2 = Metric("Break-even", "9 bundles", "per day")
note = Note("Bought separately these cost Rp64.000. The bundle saves the customer Rp5.500 and still beats your usual 22% margin.")`,
    whatsapp: "Rain bundle price: Rp58.500 (cost Rp46.200, margin 27%, profit Rp12.300/bundle). Break-even 9 bundles/day.",
  },
  {
    id: "refund",
    chip: "↩️ Customer wants a refund",
    prompt: "A customer says the eggs were cracked and wants a full refund. What do I do?",
    keywords: ["refund", "customer", "complaint", "komplain", "retur", "cracked"],
    lang: `root = Screen("Refund decision", "Cracked eggs · regular customer", [v, d, todo])
v = Verdict("Replace, don't refund — it costs you less and keeps the regular.", "good")
d = Decision("How do you settle it?", "Replace the tray", "Refund Rp28.000", "Replace the tray", "Replacement costs Rp19.500 at cost vs Rp28.000 cash out. She buys 3× a week — lifetime value dwarfs both.")
todo = Checklist("Say this", ["Apologise first, no questions", "Swap the tray + add 2 free eggs", "Note it in the complaint log"])`,
    whatsapp: "Refund call: replace the egg tray (cost Rp19.500) instead of refunding Rp28.000. Apologise, add 2 free eggs, log it.",
  },
];

export function plan(prompt: string): Scenario {
  const p = prompt.toLowerCase();
  let best = scenarios[0];
  let score = -1;
  for (const s of scenarios) {
    const sc = s.keywords.filter((k) => p.includes(k)).length;
    if (sc > score) { score = sc; best = s; }
  }
  return best;
}
