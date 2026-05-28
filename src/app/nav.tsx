"use client";
import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  const navItems = [
    { href: "/", label: t.nav.overview },
    { href: "/my-progress", label: t.nav.myProgress },
    { href: "/speedrun", label: t.nav.speedrun },
    { href: "/agent-autonomy", label: t.nav.autonomy },
    { href: "/debugging", label: t.nav.debugging },
    { href: "/vibe-coding", label: t.nav.vibeCoding },
    { href: "/hermes-native", label: t.nav.native },
    { href: "/tool-mastery", label: t.nav.tools },
    { href: "/model-lore", label: t.nav.models },
    { href: "/research", label: t.nav.research },
    { href: "/lifestyle", label: t.nav.lifestyle },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b" style={{ borderColor: "var(--card-border)", background: "color-mix(in srgb, var(--background-base) 85%, transparent)", backdropFilter: "blur(12px)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M16 3 L29 16 L16 29 L3 16 Z" stroke="#67e8f9" strokeWidth="1.5" opacity="0.6"/>
              <path d="M16 8 L24 16 L16 24 L8 16 Z" fill="#67e8f9"/>
            </svg>
            <span className="text-sm font-bold tracking-tight" style={{ fontFamily: "var(--font-mono)" }}>
              hermes <span style={{ color: "var(--midground)" }}>to olympian</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-0.5">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}
                className="px-2.5 py-1.5 text-xs tracking-wide uppercase"
                style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)", letterSpacing: ".08em" }}>
                {item.label}
              </Link>
            ))}
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2" style={{ color: "var(--text-secondary)" }} aria-label="Toggle menu">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
        {open && (
          <div className="md:hidden pb-4 space-y-0.5">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                className="block px-3 py-2 text-xs tracking-wide uppercase"
                style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)", letterSpacing: ".08em" }}>
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
