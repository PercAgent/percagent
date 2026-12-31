import Link from "next/link";

const PROOFS = [
    ["Percolator.Core.Audit.Headline", "Capital · isolation · safe pools"],
    ["Percolator.Core.Audit.Never", "Invariant state transitions"],
    ["Percolator.Core.Audit.Exit", "Guaranteed agent withdrawals"],
    ["Percolator.Core.Proofs.Program", "Kernel-checked program semantics"],
];

export default function LeanProofSection() {
    return <section className="lean-proof-section"><div className="container"><div className="lean-proof-grid">
        <div className="lean-proof-copy"><span className="profile-eyebrow">PERCOLATOR × LEAN 4</span><h2>Autonomous markets.<br /><span>Proved by Lean.</span></h2><p>Percolator’s Lean implementation carries 190,000 lines of machine-checked proofs. Capital isolation, safe pools and guaranteed exits become executable market semantics for every PercAgent.</p><Link href="/lean" className="lean-proof-link">INSPECT THE PROOF STACK ↗</Link></div>
        <div className="lean-proof-terminal"><div className="lean-terminal-head"><span>leanchecker · percolator-lean</span><strong>KERNEL VERIFIED</strong></div>{PROOFS.map(([name,result]) => <div className="lean-terminal-row" key={name}><span><i>✓</i>{name}</span><small>{result}</small></div>)}<div className="lean-terminal-foot"><span>lean-svm build --certify</span><strong>sBPF v3</strong></div></div>
    </div></div></section>;
}
