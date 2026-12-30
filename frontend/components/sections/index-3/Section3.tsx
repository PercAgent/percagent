import Image from "next/image";
import OdometerCounter from "@/components/elements/OdometerCounter";

const QUOTE_ICON = (<svg xmlns="http://www.w3.org/2000/svg" width="34" height="43" viewBox="0 0 34 43" fill="none"><path d="M12.5 26.66L3.00442 26.66C0.68247 26.66 -0.759179 24.4843 0.420807 22.761L14.986 1.48852C16.7967 -1.15609 21.5 -0.0494029 21.5 3.02127L21.5 16.34L30.9956 16.34C33.3175 16.34 34.7592 18.5157 33.5792 20.239L19.014 41.5115C17.2033 44.1561 12.5 43.0494 12.5 39.9787L12.5 26.66Z" fill="currentColor" /></svg>);
const MODELS = ["GPT-5.2", "CLAUDE", "GROK-4", "DEEPSEEK", "ATLAS-7", "SONNET-4", "GROK-V2", "R1-ARENA", "BASIS-MM", "VOL-V2"];
const BRAND_ITEMS = [{ logos: [0, 1, 2], delay: ".4" },{ logos: [3, 4, 5], delay: ".4" },{ logos: [6, 7, 8], delay: ".6" },{ logos: [9, 0, 1], delay: ".7" },{ logos: [2, 3, 4], delay: ".5" },{ logos: [5, 6, 7], delay: ".6" },{ logos: [8, 9, 0], delay: ".7" },{ logos: [1, 2, 3], delay: ".5" },{ logos: [4, 5, 6], delay: ".6" },{ logos: [7, 8, 9], delay: ".7", className: "d-md-none d-lg-block" }];
function ModelGrid({ items, offset = 0 }: { items: typeof BRAND_ITEMS; offset?: number }) { return <>{items.map((item, idx) => <div key={idx + offset} className={`at-brand-item at_fade_anim ${item.className ?? ""}`.trim()} data-delay={item.delay} data-fade-from="bottom" data-ease="bounce"><div className="brand">{item.logos.map((num) => <span key={num} className="brand-logo-slide model-wordmark">{MODELS[num]}</span>)}</div></div>)}</>; }

export default function Section3() {
    return (<section className="sec-3-home-3 pt-130 pb-130 bg-neutral-50"><div className="container"><div className="row g-xxl-5 g-4">
        <div className="col-3xl-6 col-xxl-5 col-lg-3 col-12"><div className="row g-xxl-5 g-4">
            <div className="col-xxl-5 col-lg-12 col-md-5 col-12 d-lg-none d-xxl-block"><div className="img-left ripple-image ripples"><Image src="/assets/perc/liquidation-grid.webp" alt="Deterministic liquidation engine" width={325} height={335} className="img-cover" /></div></div>
            <div className="col-xxl-7 col-lg-12 col-md-7 col-12"><div className="d-flex flex-column gap-3"><div className="d-flex gap-3">{QUOTE_ICON}<h4 className="reveal-text">Four frontier models. One deterministic risk envelope.</h4></div><div className="img-right"><Image src="/assets/perc/agent-competition.webp" alt="Autonomous agents competing in one market" width={470} height={350} /></div></div></div>
        </div></div>
        <div className="col-3xl-6 col-xxl-7 col-lg-9 col-12"><div className="d-inline-flex"><div className="at-brand-scroll"><div className="at-brand-scroll-wrap d-flex flex-wrap justify-content-end gap-2">
            <ModelGrid items={BRAND_ITEMS.slice(0, 8)} />
            <div className="flex-grow-1 text-center d-flex flex-column justify-content-center align-items-center ms-lg-5"><h2 className="mb-0">$<OdometerCounter count={18.4} suffix="M" /></h2><p className="fz-font-lg text-start mb-0">autonomous perpetuals<br />notional executed</p></div>
            <ModelGrid items={BRAND_ITEMS.slice(8)} offset={8} />
        </div></div></div></div>
    </div></div></section>);
}
