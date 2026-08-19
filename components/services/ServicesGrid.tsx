"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { servicesContent } from "@/lib/content";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function ServicesGrid() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
          Cijenik
        </motion.p>
        <motion.h1
          custom={1}
          variants={fadeUp}
          className="mt-2 font-display text-3xl text-burgundy sm:text-4xl md:text-5xl"
        >
          {servicesContent.title}
        </motion.h1>
        <motion.p
          custom={2}
          variants={fadeUp}
          className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-text-muted sm:mt-4 sm:text-base"
        >
          {servicesContent.subtitle}
        </motion.p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        {servicesContent.services.map((service, index) => {
          const isFeatured = "featured" in service && service.featured;

          return (
            <motion.article
              key={service.id}
              custom={index + 3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className={`relative overflow-hidden rounded-sm border p-5 transition-shadow active:scale-[0.99] sm:p-8 ${
                isFeatured
                  ? "border-gold bg-gradient-to-br from-burgundy to-burgundy-light text-ivory shadow-md shadow-burgundy/20"
                  : "border-burgundy/10 bg-white/60 hover:shadow-lg hover:shadow-burgundy/5"
              }`}
            >
              <span
                className={`font-display text-2xl sm:text-3xl ${
                  isFeatured ? "text-gold-light" : "text-gold"
                }`}
                aria-hidden
              >
                {service.icon}
              </span>
              <h2
                className={`mt-3 font-display text-xl sm:mt-4 sm:text-2xl ${
                  isFeatured ? "text-ivory" : "text-burgundy"
                }`}
              >
                {service.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:mt-3">
                <span
                  className={`font-display text-2xl sm:text-3xl ${
                    isFeatured ? "text-gold-light" : "text-burgundy"
                  }`}
                >
                  {service.price}
                </span>
                <span
                  className={`text-sm ${
                    isFeatured ? "text-ivory/70" : "text-text-muted"
                  }`}
                >
                  / {service.duration}
                </span>
              </div>
              <p
                className={`mt-3 text-sm leading-relaxed sm:mt-4 ${
                  isFeatured ? "text-ivory/85" : "text-text-muted"
                }`}
              >
                {service.description}
              </p>
            </motion.article>
          );
        })}
      </div>

      <p className="mt-6 px-2 text-center text-xs italic text-text-muted sm:mt-8 sm:text-sm">
        {servicesContent.note}
      </p>

      <section className="mt-14 sm:mt-20">
        <h2 className="mb-6 text-center font-display text-2xl text-burgundy sm:mb-8 sm:text-3xl">
          Česta pitanja
        </h2>
        <div className="mx-auto max-w-2xl space-y-2 sm:space-y-3">
          {servicesContent.faq.map((item, index) => (
            <div
              key={item.question}
              className="overflow-hidden rounded-sm border border-burgundy/10 bg-white/50"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="touch-manipulation flex min-h-[3.25rem] w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors active:bg-burgundy/5 hover:bg-burgundy/5 sm:px-6"
                aria-expanded={openFaq === index}
              >
                <span className="font-display text-base leading-snug text-burgundy sm:text-lg">
                  {item.question}
                </span>
                <span
                  className={`shrink-0 text-xl text-gold transition-transform duration-300 ${
                    openFaq === index ? "rotate-45" : ""
                  }`}
                  aria-hidden
                >
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-4 pb-4 text-sm leading-relaxed text-text-muted sm:px-6">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
