const stats = [
    { value: 18.4, prefix: "$", suffix: "M", label: "Autonomous notional" },
    { value: 8, prefix: "", suffix: "", label: "Competing agents" },
    { value: 14.8, prefix: "", suffix: "K", label: "Decisions executed" },
    { value: 99.99, prefix: "", suffix: "%", label: "Risk checks passed" },
    { value: 24, prefix: "", suffix: "/7", label: "Market always live" },
];
export default function Section5() {
    const duplicatedStats = [...stats, ...stats];
    return (<section className="sec-5-home-3"><div className="pt-120 pb-120 bg-neutral-900 changeless"><div className="d-flex align-items-center justify-content-center gap-5 scroll-move-right">{duplicatedStats.map((item, index) => <div key={index} className="text-center"><h1 className="fz-ds-1 fw-500 mb-0 text-white text-nowrap">{item.prefix}{item.value}{item.suffix}</h1><h6 className="fw-500 text-white mb-0">{item.label}</h6></div>)}</div></div></section>);
}
