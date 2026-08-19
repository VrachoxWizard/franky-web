"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutContent } from "@/lib/content";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function AboutContent() {
  return (
    <div id="main-content" className="page-shell mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
      <motion.div
        initial="hidden"
        animate="visible"
        className="mb-10 text-center sm:mb-16"
      >
        <motion.p
          custom={0}
          variants={fadeUp}
          className="font-display text-xs tracking-[0.25em] text-gold uppercase sm:text-sm sm:tracking-[0.3em]"
        >
          Biografija
        </motion.p>
        <motion.h1
          custom={1}
          variants={fadeUp}
          className="mt-2 font-display text-3xl text-burgundy sm:text-4xl md:text-5xl"
        >
          {aboutContent.title}
        </motion.h1>
      </motion.div>

      <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-5 lg:gap-16">
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative mx-auto w-full max-w-sm lg:col-span-2 lg:mx-0 lg:max-w-none"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm shadow-xl shadow-burgundy/10">
            <Image
              src={aboutContent.portrait.src}
              alt={aboutContent.portrait.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 40vw"
            />
          </div>
          <div
            aria-hidden
            className="absolute -bottom-3 -right-3 -z-10 hidden h-full w-full rounded-sm border border-gold/30 sm:block"
          />
        </motion.div>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-3"
        >
          <p className="font-display text-lg leading-relaxed text-burgundy italic sm:text-xl md:text-2xl">
            {aboutContent.intro}
          </p>
          <div className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed text-text-muted sm:mt-8 sm:text-base">
            {aboutContent.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="mt-8 border-l-2 border-gold pl-4 sm:mt-10 sm:pl-6">
            <p className="font-display text-base italic text-burgundy sm:text-lg md:text-xl">
              {aboutContent.quote}
            </p>
            <footer className="mt-2 text-sm text-text-muted">
              {aboutContent.quoteAuthor}
            </footer>
          </blockquote>
        </motion.div>
      </div>

      <section className="mt-16 sm:mt-28">
        <motion.h2
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-8 text-center font-display text-2xl text-burgundy sm:mb-10 sm:text-3xl"
        >
          {aboutContent.subtitle}
        </motion.h2>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {aboutContent.timeline.map((item, index) => (
            <motion.article
              key={item.year}
              custom={5 + index}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="rounded-sm border border-burgundy/10 bg-white/50 p-5 transition-shadow hover:shadow-md hover:shadow-burgundy/5 sm:p-6"
            >
              <span className="font-display text-xl text-gold sm:text-2xl">
                {item.year}
              </span>
              <h3 className="mt-2 font-display text-base text-burgundy sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
