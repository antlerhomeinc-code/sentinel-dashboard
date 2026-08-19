# Sentinel dashboard — static demo

Public, static preview of the Sentinel dashboard UI, hosted on GitHub Pages for
design iteration. Contains **demo data only** — no trading logic, no API keys,
no live backend, no account information.

When served statically (GitHub Pages or `file:`), `app.js` falls back to demo
mode: fake BTC/ETH prices jitter every 2s, freshness flips as ages randomize,
and the kill switch flips the local demo state to HALTED (reload to reset).
Against the real Sentinel API it behaves exactly like the production frontend.
