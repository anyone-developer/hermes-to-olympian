import type { Metadata } from "next";
import "./globals.css";
import Nav from "./nav";
import { Providers } from "./providers";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "Hermes to Olympian — Achievements Guide",
  description: "Hermes Agent 全成就解锁指南：从铜牌到奥林匹亚的速通攻略",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full antialiased dark" suppressHydrationWarning>
      <body className="min-h-full flex flex-col" style={{ background: "var(--background)", color: "var(--foreground)" }} suppressHydrationWarning>
        <Providers>
          <Nav />
          <main className="flex-1 overflow-y-auto">{children}</main>
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer className="border-t py-6 sm:py-8 text-center text-xs sm:text-sm" style={{ borderColor: "var(--card-border)", color: "var(--muted)" }}>
      <span className="ha-kicker">hermes achievements guide</span>
      <span className="mx-2" style={{ color: "var(--card-border)" }}>·</span>
      <span>based on plugin source analysis</span>
      <span className="mx-2" style={{ color: "var(--card-border)" }}>·</span>
      <a href="https://github.com/anyone-developer/hermes-to-olympian" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)" }}>
        GitHub
      </a>
    </footer>
  );
}
