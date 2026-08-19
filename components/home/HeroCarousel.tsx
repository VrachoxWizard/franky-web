"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroContent, heroImage } from "@/lib/content";

export default function HeroCarousel() {
  return (
    <section
      id="main-content"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden"
    >
      <Image
        src={heroImage.src}
        alt={heroImage.alt}
        fill
        priority
        className="object-cover object-[center_30%] sm:object-center"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#2a1810]/45 via-[#2a1810]/25 to-[#2a1810]/55" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-[calc(6rem+env(safe-area-inset-bottom,0px))] text-center sm:px-6 sm:pt-24 sm:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-3 font-display text-[0.65rem] tracking-[0.18em] text-gold-light uppercase xs:text-xs sm:mb-4 sm:text-sm sm:tracking-[0.35em]"
        >
          {heroContent.subheadline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-display text-[1.75rem] leading-[1.15] font-light text-ivory xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {heroContent.headline}
          <br />
          <span className="mt-1 inline-block italic text-gold-light sm:mt-0">
            {heroContent.headlineAccent}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
        >
          <Link
            href={heroContent.ctaPrimary.href}
            className="touch-target touch-manipulation flex items-center justify-center rounded-sm border border-gold bg-gold/15 px-6 py-3.5 font-body text-sm tracking-wide text-ivory backdrop-blur-sm transition-all active:scale-[0.98] hover:bg-gold hover:text-text sm:px-8"
          >
            {heroContent.ctaPrimary.label}
          </Link>
          <Link
            href={heroContent.ctaSecondary.href}
            className="touch-target touch-manipulation flex items-center justify-center rounded-sm border border-ivory/50 px-6 py-3.5 font-body text-sm tracking-wide text-ivory transition-all active:scale-[0.98] hover:border-gold hover:text-gold sm:px-8"
          >
            {heroContent.ctaSecondary.label}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
