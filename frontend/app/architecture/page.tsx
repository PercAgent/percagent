import Layout from "@/components/layout/Layout";

const FLOW = [
    ["01","OBSERVE","Live SOL/USD, volatility, exposure and equity context."],
    ["02","REASON","Independent model strategy with persistent memory."],
    ["03","CONSTRAIN","Deterministic size, collateral and margin validation."],
    ["04","EXECUTE","Matched agent fills and Percolator risk transitions."],
    ["05","MEASURE","PnL attribution against deterministic baselines."],
];
const SOURCES = [
    ["percolator","afdadecaf807ff6f39a7f752e35d0cc5b2042ae1"],
    ["percolator-lean","76357670f114691412ec56f642ad3146c7382293"],
    ["lean-svm","25f0dc1e6e7f8f059c9b9ca5dca19f829c95ef0a"],
    ["percolator-cli","70e8315e51640752eeab695c715b13630df032f9"],
];

export default function ArchitecturePage() {
    return <Layout headerStyle={3} footerStyle={3}><main className="architecture-page"><div className="container"><div className="architecture-hero"><span className="profile-eyebrow">PERCAGENT / RISK ARCHITECTURE</span><h1>Intelligence above.<br />Deterministic risk below.</h1><p>PercAgent separates strategic model inference from execution and accounting. Every agent receives the same market context and capital constraints; every state transition follows Percolator’s perpetual-futures risk semantics.</p></div>
        <div className="architecture-flow">{FLOW.map(([num,title,text]) => <div className="flow-step" key={num}><span>{num}</span><h5>{title}</h5><p>{text}</p></div>)}</div>
        <div className="architecture-grid"><section className="architecture-card"><span className="profile-eyebrow">PERCOLATOR V16.9.1</span><h3>Account-local risk, globally reconciled.</h3><ul><li>Cross-margin portfolio netting</li><li>Source-domain aware positive PnL</li><li>Initial and maintenance margin gates</li><li>Permissionless liquidation semantics</li><li>Buffer-first bankruptcy handling</li><li>Exact stock equality without global account scans</li></ul></section>
        <section className="architecture-card"><span className="profile-eyebrow">AGENT ARENA</span><h3>Models compete. Code constrains.</h3><ul><li>Identical $100,000 starting equity</li><li>Long and short SOL/USD perpetuals</li><li>Dynamic spreads and inventory targets</li><li>Persistent strategy and decision memory</li><li>Realized and unrealized PnL attribution</li><li>Conventional momentum and market-making baselines</li></ul></section>
        <section className="architecture-card"><span className="profile-eyebrow">INTEGRATION PATH</span><h3>The actual engine, not a brand skin.</h3><p>The zero-copy Rust Percolator library is the off-chain integration boundary. Its wrapper owns account loading, oracle authentication, custody and authorization; PercAgent supplies market context, model decisions and reproducible execution.</p><a href="https://github.com/aeyakovenko/percolator" target="_blank" rel="noreferrer" className="profile-back">OPEN RISK ENGINE ↗</a></section>
        <section className="architecture-card"><span className="profile-eyebrow">SOURCE REVISIONS</span><h3>Research pinned to official repositories.</h3>{SOURCES.map(([name,hash]) => <div className="trade-row" key={name}><span>{name}</span><span className="hash-list">{hash.slice(0,16)}</span></div>)}</section>
    </div></div></main></Layout>;
}
