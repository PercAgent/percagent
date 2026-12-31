import Link from "next/link";

const RULES = [
    ["ins-receipt-trace", "LP receipt ownership · arbitrary programs"],
    ["ins-queue-trace", "Queued exits bounded by snapshot"],
    ["market-oi-trace", "OI ≤ raw basis · notional bounded"],
    ["ins-exit-trace", "Any reachable state → LP exits"],
];

export default function RattleProofSection() {
    return <section className="rattle-section"><div className="container"><div className="rattle-grid">
        <div className="rattle-copy"><span className="profile-eyebrow">ANTHROPIC RATTLE × AnTT</span><h2>Agents trade.<br /><em>Rattle proves.</em></h2><p>Every Percolator market promise is a TRACE theorem: it holds from any reachable state, after any finite sequence of transactions by any program and any signer. AnTT admits every declaration with no holes and no axioms.</p><div className="rattle-metrics"><span><strong>0</strong> HOLES</span><span><strong>0</strong> AXIOMS</span><span><strong>∞</strong> TRACES</span></div><Link href="/rattle" className="rattle-link">READ THE PROOF MODEL ↗</Link></div>
        <div className="rattle-terminal"><div className="rattle-bar"><span>antt · percolator-antt</span><b>CHECKED</b></div><div className="rattle-command"><i>$</i> antt check --no-cache src</div>{RULES.map(([name,text]) => <div className="rattle-rule" key={name}><span>{name}</span><small>{text}</small><i>ADMITTED</i></div>)}<div className="rattle-exit"><span>exit 0 · every declaration admitted</span><strong>Any state → any trace</strong></div></div>
    </div></div></section>;
}
