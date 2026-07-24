import Link from "next/link";

export default function HomePage() {
  return (
    <main className="hero">
      <h1>Start with CSR, then compare the rest.</h1>
      <p>
        This starter app is built to explain rendering strategies one route at a time.
        Begin with the CSR page, then add SSR, SSG, and ISR using the same layout and
        comparison pattern.
      </p>
      <div className="grid two">
        <section className="card">
          <h3>Recommended order</h3>
          <p>CSR first, SSR second, SSG third, ISR fourth.</p>
        </section>
        <section className="card">
          <h3>Next step</h3>
          <p>
            Open the <Link href="/csr">CSR page</Link> and use it as the template for the other routes.
          </p>
        </section>
      </div>
    </main>
  );
}