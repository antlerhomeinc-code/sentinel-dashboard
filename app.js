const $ = (id) => document.getElementById(id);

function render(s) {
  const m = $("mode");
  m.textContent = `${s.mode}  ·  ${s.op_state}`;
  m.className = s.op_state === "RUNNING" ? "running" : "halted";
  $("prices").innerHTML = s.prices.map(p =>
    `<div class="price ${p.fresh ? "fresh" : "stale"}">
       ${p.symbol}: $${p.price} <small>(${p.age_seconds}s ${p.fresh ? "fresh" : "STALE"})</small>
     </div>`).join("");
}

// --- demo mode: static hosting (GitHub Pages) has no API behind it ---
let demo = false;
const DEMO = { mode: "paper", op_state: "RUNNING", prices: [
  { symbol: "BTC/USDT", price: 67231.5, age_seconds: 3, fresh: true },
  { symbol: "ETH/USDT", price: 3418.2, age_seconds: 7, fresh: true },
]};

function startDemo() {
  demo = true;
  const b = document.createElement("div");
  b.id = "demo-banner";
  b.textContent = "DEMO DATA — static preview, no live backend";
  document.body.prepend(b);
  render(DEMO);
  setInterval(() => {
    for (const p of DEMO.prices) {
      p.price = Math.round(p.price * (1 + (Math.random() - 0.5) * 0.002) * 10) / 10;
      p.age_seconds = Math.floor(Math.random() * 20);
      p.fresh = p.age_seconds < 15;
    }
    render(DEMO);
  }, 2000);
}

if (location.hostname.endsWith("github.io") || location.protocol === "file:") {
  startDemo();
} else {
  fetch("/api/state").then(r => r.json()).then(s => {
    render(s);
    new EventSource("/api/stream").onmessage = (e) => render(JSON.parse(e.data));
  }).catch(startDemo);
}

$("kill").onclick = async () => {
  if (!confirm("Engage kill switch? This HALTS the system.")) return;
  if (demo) { DEMO.op_state = "HALTED"; render(DEMO); return; }
  render(await (await fetch("/api/kill", { method: "POST" })).json());
};
