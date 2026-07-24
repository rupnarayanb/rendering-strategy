"use client";

import { useEffect, useState } from "react";
import { StrategyCard } from "@/components/StrategyCard";

export default function CsrPage() {
  const [browserInfo, setBrowserInfo] = useState({
    loaded: false,
    timezone: "loading...",
    language: "loading...",
    width: "loading...",
    generatedAt: "loading..."
  });

  useEffect(() => {
    const now = new Date();

    setBrowserInfo({
      loaded: true,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language,
      width: `${window.innerWidth}px`,
      generatedAt: now.toLocaleTimeString()
    });
  }, []);

  return (
    <main className="page grid" style={{ gap: 18 }}>
      <div className="hero">
        <h1>Client-side Rendering</h1>
        <p>
          The page shell loads first, then the browser fills in the data after hydration.
          This route should show browser-only information that is not available until the
          client runs.
        </p>
      </div>

      <StrategyCard
        label="CSR"
        title="Data appears after the client runs"
        description="Use this as the baseline route for the project. The visible data is collected in the browser using client-side APIs."
        data={`loaded: ${browserInfo.loaded}\ntimezone: ${browserInfo.timezone}\nlanguage: ${browserInfo.language}\nviewport width: ${browserInfo.width}\nclient timestamp: ${browserInfo.generatedAt}`}
        note="This page is intentionally browser-driven so you can compare it later with SSR, SSG, and ISR pages."
      />
    </main>
  );
}