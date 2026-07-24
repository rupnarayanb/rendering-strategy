import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rendering Strategies Demo",
  description: "A learning app for CSR, SSR, SSG, and ISR"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="topbar">
            <div className="brand">
              <strong>Rendering Strategies Demo</strong>
              <span>CSR, SSR, SSG, and ISR in one app</span>
            </div>
            <Nav />
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}