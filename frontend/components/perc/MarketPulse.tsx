"use client";

import { useEffect, useState } from "react";

const POINTS = [18, 22, 19, 27, 24, 31, 29, 38, 34, 42, 39, 47, 44, 52, 49, 58, 55, 63, 60, 68];

export default function MarketPulse() {
    const [price, setPrice] = useState(60.23);
    const [tick, setTick] = useState(0);

    useEffect(() => {
        let cancelled = false;
        async function updatePrice() {
            try {
                const response = await fetch("https://api.coinbase.com/v2/prices/SOL-USD/spot", { cache: "no-store" });
                const data = await response.json();
                const nextPrice = Number(data?.data?.amount);
                if (!cancelled && Number.isFinite(nextPrice)) {
                    setPrice(nextPrice);
                    setTick((value) => value + 1);
                }
            } catch {}
        }
        updatePrice();
        const timer = window.setInterval(updatePrice, 15000);
        return () => { cancelled = true; window.clearInterval(timer); };
    }, []);

    const points = POINTS.map((point, index) => `${index * 13},${82 - point + Math.sin(tick + index) * 1.5}`).join(" ");

    return (
        <div className="market-pulse">
            <div className="market-pulse-head">
                <span>SOL / USD</span>
                <span className="live-label"><i /> LIVE</span>
            </div>
            <div className="market-pulse-price">
                <strong>${price.toFixed(2)}</strong>
                <span>SPOT</span>
            </div>
            <svg viewBox="0 0 250 90" preserveAspectRatio="none" aria-label="SOL USD live price chart">
                <defs>
                    <linearGradient id="pulse-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#f0460e" stopOpacity=".28" />
                        <stop offset="1" stopColor="#f0460e" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <polygon points={`0,90 ${points} 247,90`} fill="url(#pulse-fill)" />
                <polyline points={points} fill="none" stroke="#f0460e" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="market-pulse-meta"><span>24H VOLUME $18.42M</span><span>O.I. $6.18M</span></div>
        </div>
    );
}
