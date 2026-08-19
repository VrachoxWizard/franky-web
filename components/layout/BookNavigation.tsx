"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navItems } from "@/lib/content";

export default function BookNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Glavna navigacija"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-burgundy/10 bg-ivory/95 backdrop-blur-md"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="mx-auto flex max-w-4xl items-stretch justify-center px-2 py-2 sm:px-4 sm:py-3">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className="group relative flex min-h-[3.25rem] flex-1 touch-manipulation flex-col items-center justify-center gap-0.5 rounded-sm px-1 py-2 text-center transition-colors active:bg-burgundy/5 sm:gap-1 sm:px-2"
            >
              <span
                className={`font-display text-sm tracking-widest transition-colors sm:text-xs ${
                  isActive ? "text-gold" : "text-text-muted group-hover:text-burgundy"
                }`}
              >
                {item.shortLabel}
              </span>
              <span
                className={`hidden font-body text-sm transition-colors xs:block sm:text-[0.8rem] ${
                  isActive
                    ? "font-medium text-burgundy"
                    : "text-text-muted group-hover:text-burgundy"
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute -top-px left-1/2 h-0.5 w-10 -translate-x-1/2 rounded-full bg-gold sm:-top-0.5"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {index < navItems.length - 1 && (
                <span
                  aria-hidden
                  className="absolute right-0 top-1/2 hidden h-8 w-px -translate-y-1/2 bg-burgundy/15 sm:block"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
