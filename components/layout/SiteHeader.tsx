"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/content";

export default function SiteHeader() {
  const pathname = usePathname();
  const onHero = pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 sm:px-10 sm:py-5 ${
        onHero
          ? "bg-gradient-to-b from-[#2a1810]/80 via-[#2a1810]/45 to-transparent backdrop-blur-[2px]"
          : "border-b border-burgundy/8 bg-ivory/95 backdrop-blur-md"
      }`}
      style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top, 0px))" }}
    >
      <Link
        href="/"
        className={`group touch-manipulation font-display text-lg tracking-[0.06em] transition-opacity hover:opacity-90 active:opacity-80 sm:text-2xl sm:tracking-[0.08em] ${
          onHero ? "text-ivory drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]" : "text-burgundy"
        }`}
      >
        {siteConfig.name.split(" ")[0]}{" "}
        <span
          className={`font-semibold ${onHero ? "text-gold-light" : "text-gold"}`}
        >
          {siteConfig.name.split(" ")[1]?.[0]}.
        </span>
      </Link>

      <div
        aria-hidden
        className={`flex items-center gap-2 sm:gap-3 ${onHero ? "drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]" : ""}`}
      >
        <span
          className={`h-px w-6 sm:w-10 ${onHero ? "bg-gold-light/80" : "bg-gold/70"}`}
        />
        <span
          className={`font-display text-[0.6rem] tracking-[0.28em] uppercase sm:text-xs sm:tracking-[0.35em] ${
            onHero ? "text-gold-light" : "text-burgundy/70"
          }`}
        >
          Klavir
        </span>
      </div>
    </header>
  );
}
