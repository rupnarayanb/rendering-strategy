import { unstable_noStore as noStore } from "next/cache";
import { headers } from "next/headers";
import { StrategyCard } from "@/components/StrategyCard";

export default async function SsrPage() {
  noStore();

  const requestHeaders = headers();
  const userAgent = requestHeaders.get("user-agent") ?? "unknown";
  const acceptLanguage = requestHeaders.get("accept-language") ?? "unknown";
  const generatedAt = new Date().toISOString();

  return (
    <main className="page grid" style={{ gap: 18 }}>
      <div className="hero">
        <h1>Server-side Rendering</h1>
        <p>
          The server generates this page on each request, then sends ready-to-render HTML to
          the browser. This route is useful when data must be fresh per request.
        </p>
      </div>

      <StrategyCard
        label="SSR"
        title="Data is generated on the server per request"
        description="This page runs on the server and includes request-aware values captured before the response is sent."
        data={`rendered on server: true\nserver timestamp (ISO): ${generatedAt}\naccept-language header: ${acceptLanguage}\nuser-agent snippet: ${userAgent.slice(0, 80)}${userAgent.length > 80 ? "..." : ""}`}
        note="Refresh this page multiple times to see server timestamps update on each request."
      />
    </main>
  );
}
