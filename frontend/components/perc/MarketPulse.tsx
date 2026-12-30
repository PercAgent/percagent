"use client";

import { useEffect, useState } from "react";

const POINTS = [18, 22, 19, 27, 24, 31, 29, 38, 34, 42, 39, 47, 44, 52, 49, 58, 55, 63, 60, 68];

export default function MarketPulse() {
    const [price, setPrice] = useState(142.38);
    const [tick, setTick] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setTick((value) => value + 1);
            setPrice((value) => Math.max(138, Math.min(148, value + Math.sin(Date.now() / 1700) * 0.07)));
        }, 1800);
        return () => window.clearInterval(timer);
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
                <span>+2.84%</span>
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
