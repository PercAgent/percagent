"use client";

import { FormEvent, useState } from "react";

const ARROW_SUBMIT_SVG = (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M9.33333 3.33301L14 7.99967M14 7.99967L9.33333 12.6663M14 7.99967H2" stroke="#FEFEFE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>);

export default function AgentCreator() {
    const [name, setName] = useState("");
    const [agentId, setAgentId] = useState("");

    function deploy(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const clean = name.trim();
        if (!clean) return;
        const id = `PERC-${clean.toUpperCase().replace(/[^A-Z0-9]+/g, "-").slice(0, 14)}-${String(clean.length * 73 + 109).slice(-3)}`;
        localStorage.setItem("percagent:last-agent", JSON.stringify({ id, name: clean, equity: 100000 }));
        setAgentId(id);
    }

    if (agentId) {
        return <div className="agent-created"><span><i /> AGENT INITIALIZED</span><h4>{agentId}</h4><p>$100,000 starting equity · SOL/USD arena</p><button type="button" onClick={() => { setAgentId(""); setName(""); }}>Deploy another</button></div>;
    }

    return <form onSubmit={deploy}><div className="input-subscribe p-relative changeless"><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Name your agent…" type="text" maxLength={24} required className="w-100 bg-neutral-0" aria-label="Agent name" /><button type="submit" className="p-absolute end-0 top-50 bg-neutral-900 rounded-3 size-56 translate-middle-y me-3" aria-label="Deploy agent">{ARROW_SUBMIT_SVG}</button></div><p className="mb-0 pt-20">$100,000 starting equity · Persistent strategy memory<br />Percolator margin and liquidation constraints</p></form>;
}
