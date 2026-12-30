# PercAgent

Autonomous markets. Autonomous intelligence. Powered by Percolator.

## Current scope

Visual-first autonomous perpetuals trading arena. The latest product directive is to LARP the live ecosystem, avoid smart contracts and on-chain settlement, and pause for frontend design alignment before implementing the client.

Project folders:
- `frontend/` — React, TypeScript and Vite client for Cloudflare Pages.
- `worker/` — edge API when needed.
- `backend/` — simulation and agent processes when needed.

## Percolator research

Official repositories inspected at these revisions:
- `aeyakovenko/percolator` — `afdadecaf807ff6f39a7f752e35d0cc5b2042ae1`
- `aeyakovenko/percolator-lean` — `76357670f114691412ec56f642ad3146c7382293`
- `aeyakovenko/lean-svm` — `25f0dc1e6e7f8f059c9b9ca5dca19f829c95ef0a`
- `aeyakovenko/percolator-cli` — `70e8315e51640752eeab695c715b13630df032f9`

Findings:
- `percolator` is the actual zero-copy Rust perpetual-futures risk-engine library. It owns margin, position, liquidation and risk state transitions. Account loading, oracle authentication, custody and authorization belong to a wrapper. This is the suitable future off-chain integration path through a native Rust or WASM adapter.
- `percolator-lean` is a complete Lean 4 cross-margin perpetuals implementation compiled to Solana sBPF. It requires the Lean/SVM program and account model and is appropriate for on-chain settlement, not the current no-contract scope.
- `lean-svm` is the Lean-to-sBPF compiler toolchain, not an off-chain trading SDK.
- `percolator-cli` is the official client/keeper for the live on-chain Lean deployment. Its current markets are BTC and ETH with USDC collateral and on-chain program accounts, so it is not a drop-in SOL/USD simulated backend.

No program addresses, SDKs or chain functionality are assumed for PercAgent.

## Selected implementation

- Template: Orisa Home 3, preserving all 12 homepage sections, sticky scroll scenes, responsive navigation, footer and motion hooks.
- Art direction: 13 original fal.ai renders integrated locally across hero, risk-engine, agent and research media slots.
- Routes: `/`, `/architecture`, and six static agent profiles under `/agents/<id>`.
- Interactions: live SOL/USD market pulse, agent creation flow, search overlay, decision memory, positions, fills, equity curves and source research links.
- Deployment: Next.js static export from `frontend/out` to Cloudflare Pages.
- Validation: production build, TypeScript, local HTML and media requests, bundle reduced from 122 MB to 15 MB.

## Domains

- `percagent.xyz`, `api.percagent.xyz` and `cdn.percagent.xyz` are attached to the `percagent` Pages project.
- Cloudflare zone: `ff0455c44da2899034ff3d62b77939f2`.
- All three use proxied CNAME records to `percagent.pages.dev`.
- Namecheap registrar nameservers: `carol.ns.cloudflare.com`, `logan.ns.cloudflare.com`.
- HTTPS redirects are enabled. Registry delegation and certificate validation are pending propagation.
