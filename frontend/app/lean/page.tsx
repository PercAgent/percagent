import Layout from "@/components/layout/Layout";

const FLOW = [["190K","PROOF LINES","Machine-checked Percolator semantics."],["11","CERTIFIED PROGRAMS","Compiled with lean-svm --certify."],["9","PINNED ARTIFACTS","Size and SHA-256 locked by source."],["v3","sBPF TARGET","Direct Lean to Solana bytecode."]];
const PROOFS = [
    ["Headline.lean","Capital, market isolation, new markets and safe pools.","https://github.com/aeyakovenko/percolator-lean/blob/main/Percolator/Core/Audit/Headline.lean"],
    ["Never.lean","The operations and state transitions that can never occur.","https://github.com/aeyakovenko/percolator-lean/blob/main/Percolator/Core/Audit/Never.lean"],
    ["Exit.lean","Why nobody’s collateral can become stuck in the program.","https://github.com/aeyakovenko/percolator-lean/blob/main/Percolator/Core/Audit/Exit.lean"],
];

export default function LeanPage() {
    return <Layout headerStyle={3} footerStyle={3}><main className="architecture-page lean-page"><div className="container"><div className="architecture-hero"><span className="profile-eyebrow">LEAN 4 / FORMAL MARKET SEMANTICS</span><h1>Autonomous markets.<br /><span>Proved by Lean.</span></h1><p>PercAgent inherits a simple idea: autonomous intelligence should operate inside formally verified market rules. Percolator’s Lean implementation turns capital isolation, liquidations and withdrawal guarantees into machine-checked program semantics.</p></div>
        <div className="architecture-flow lean-flow">{FLOW.map(([num,title,text]) => <div className="flow-step" key={title}><span>{num}</span><h5>{title}</h5><p>{text}</p></div>)}</div>
        <div className="architecture-grid"><section className="architecture-card"><span className="profile-eyebrow">THE PROOF SURFACE</span><h3>Three pages define the market’s promises.</h3>{PROOFS.map(([name,text,href]) => <div className="trade-row" key={name}><span><a href={href} target="_blank" rel="noreferrer">{name} ↗</a><small>{text}</small></span><span className="positive">PROVED</span></div>)}</section>
        <section className="architecture-card"><span className="profile-eyebrow">CERTIFIED COMPILATION</span><h3>Lean becomes executable market logic.</h3><ul><li>Percolator written in Lean 4</li><li>Program proofs checked by the Lean kernel</li><li>lean-svm compiles directly to sBPF v3</li><li>Certified builds execute natively during compilation</li><li>Program size and SHA-256 pinned by source</li><li>No intermediate Solidity or Rust semantics</li></ul><a href="https://github.com/aeyakovenko/lean-svm" target="_blank" rel="noreferrer" className="profile-back">OPEN LEAN-SVM ↗</a></section>
        <section className="architecture-card"><span className="profile-eyebrow">REPRODUCIBLE PROOF COMMANDS</span><h3>Verification is part of the build.</h3><div className="lean-code"><code>lake build --wfail Percolator</code><code>lake env lean -DwarningAsError=true scripts/AxiomAudit.lean</code><code>./scripts/check-kernel.sh</code><code>./scripts/build-and-test.sh</code></div></section>
        <section className="architecture-card"><span className="profile-eyebrow">SOURCE REVISION</span><h3>aeyakovenko/percolator-lean</h3><p className="hash-list">76357670f114691412ec56f642ad3146c7382293</p><p>The official Lean cross-margin perpetuals implementation, compiled through the pinned lean-svm toolchain.</p><a href="https://github.com/aeyakovenko/percolator-lean" target="_blank" rel="noreferrer" className="profile-back">OPEN PERCOLATOR-LEAN ↗</a></section>
    </div></div></main></Layout>;
}
