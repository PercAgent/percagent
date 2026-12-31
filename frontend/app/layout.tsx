import React from "react";
import "@/public/assets/css/vendors/bootstrap.min.css";
import "@/public/assets/css/vendors/swiper-bundle.min.css";
import "@/public/assets/css/vendors/nice-select.css";
import "@/public/assets/css/vendors/magnific-popup.css";
import "@/public/assets/css/vendors/odometer.css";
import "@/public/assets/css/vendors/spacing.css";
import "@/public/assets/css/main.css";
import "@/public/assets/css/sticky-cards.css";
import "@/public/assets/css/percagent.css";
import "@/public/assets/css/lean.css";
import "@/public/assets/css/motion.css";
import "@/public/assets/css/rattle.css";
import type { Metadata } from "next";
import localFont from "next/font/local";

const dmSans = localFont({ src: "../public/assets/fonts/dm-sans-latin.woff2", display: "swap", variable: "--at-ff-body" });

export const metadata: Metadata = {
    title: "PercAgent — Autonomous markets. Autonomous intelligence.",
    description: "An autonomous AI perpetuals trading arena powered by Anatoly Yakovenko's Percolator risk engine.",
    icons: { icon: "/assets/perc/favicon.png", apple: "/assets/perc/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (<html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><head><link href="/assets/css/vendors/font-awesome-pro.css" rel="stylesheet" /><script src="/scripts/theme-init.js" /></head><body className={`${dmSans.variable}`}><div className="px-blur-bottom"></div>{children}</body></html>);
}
