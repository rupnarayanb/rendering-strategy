import { StrategyCard } from "@/components/StrategyCard";

export const revalidate = 15;

const generatedAt = new Date().toISOString();

export default function IsrPage() {
  return (
    <main className="page grid" style={{ gap: 18 }}>
      <div className="hero">
        <h1>Incremental Static Regeneration</h1>
        <p>
          This page starts as static HTML, but Next.js can refresh it in the background after
          a revalidation window. Use this when content should stay fast but not become stale
          for too long.
        </p>
      </div>

      <StrategyCard
        label="ISR"
        title="Static HTML that can be refreshed after deployment"
        description="This route is pre-rendered like SSG, but it is allowed to regenerate after the configured revalidation interval."
        data={`initial render type: static\nrevalidate interval (seconds): ${revalidate}\ngenerated timestamp (ISO): ${generatedAt}\nper-request rendering: no\ncan refresh without full rebuild: yes`}
        note="In production, this timestamp stays stable for a short period, then updates after the next request that arrives after the revalidation window."
      />
    </main>
  );
}