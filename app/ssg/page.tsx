import { StrategyCard } from "@/components/StrategyCard";

export const dynamic = "force-static";

const generatedAt = new Date().toISOString();

export default function SsgPage() {
  return (
    <main className="page grid" style={{ gap: 18 }}>
      <div className="hero">
        <h1>Static Site Generation</h1>
        <p>
          This page is generated ahead of time and can be served as ready-made HTML without
          re-running the page for every request. Use this when content changes rarely.
        </p>
      </div>

      <StrategyCard
        label="SSG"
        title="Data is generated ahead of time"
        description="This page avoids per-request inputs, so Next.js can pre-render the HTML and reuse it for every visitor."
        data={`pre-rendered at build time: true\ngenerated timestamp (ISO): ${generatedAt}\nrequest headers used: no\nper-request rendering: no`}
        note="In production, this value stays the same until you rebuild the app, which is the main signal that this route is static."
      />
    </main>
  );
}