"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { contactContent, FORM_ENDPOINT } from "@/lib/content";

const contactSchema = z.object({
  name: z.string().min(2, "Ime mora imati barem 2 znaka"),
  email: z.string().email("Unesite ispravnu e-mail adresu"),
  service: z.string().min(1, "Odaberite vrstu usluge"),
  message: z.string().min(10, "Poruka mora imati barem 10 znakova"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      if (FORM_ENDPOINT) {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Submit failed");
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }
      setSubmitted(true);
      reset();
    } catch {
      setSubmitError("Došlo je do greške. Pokušajte ponovno.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full min-h-[2.75rem] rounded-sm border border-burgundy/15 bg-white/70 px-4 py-3 font-body text-base text-text outline-none transition-all placeholder:text-text-muted/50 focus:border-gold focus:ring-1 focus:ring-gold/30 sm:text-sm";

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-4 -right-2 hidden font-display text-[6rem] leading-none text-burgundy/5 select-none sm:block sm:text-[8rem]"
      >
        ♯
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-sm border border-gold/30 bg-white/80 p-6 text-center shadow-lg shadow-burgundy/5 sm:p-10"
          >
            <span className="font-display text-4xl text-gold" aria-hidden>
              ✦
            </span>
            <h3 className="mt-4 font-display text-xl text-burgundy sm:text-2xl">
              Poruka poslana!
            </h3>
            <p className="mt-2 text-sm text-text-muted">
              {FORM_ENDPOINT
                ? "Hvala vam — javit ću vam se uskoro."
                : "Preview mod — forma radi, ali poruka nije stvarno poslana. Spojite Formspree za produkciju."}
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="touch-manipulation mt-6 min-h-[2.75rem] text-sm text-burgundy underline underline-offset-4 transition-colors hover:text-gold"
            >
              Pošalji novu poruku
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 rounded-sm border border-burgundy/10 bg-white/60 p-5 shadow-lg shadow-burgundy/5 backdrop-blur-sm sm:space-y-5 sm:p-8"
          >
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm text-burgundy">
                Ime i prezime
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Vaše ime"
                className={inputClass}
                {...register("name")}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-burgundy-light">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm text-burgundy">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="vas@email.com"
                className={inputClass}
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-burgundy-light">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="service" className="mb-1.5 block text-sm text-burgundy">
                Vrsta usluge
              </label>
              <select
                id="service"
                className={`${inputClass} cursor-pointer appearance-none`}
                {...register("service")}
                defaultValue=""
              >
                {contactContent.serviceOptions.map((option) => (
                  <option key={option.value} value={option.value} disabled={!option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="mt-1 text-xs text-burgundy-light">
                  {errors.service.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm text-burgundy">
                Poruka
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Recite mi nešto o sebi i svojim ciljevima..."
                className={`${inputClass} min-h-[7rem] resize-y sm:resize-none`}
                {...register("message")}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-burgundy-light">
                  {errors.message.message}
                </p>
              )}
            </div>

            {submitError && (
              <p className="rounded-sm border border-burgundy/20 bg-burgundy/5 px-4 py-3 text-sm text-burgundy">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="touch-target touch-manipulation w-full rounded-sm bg-burgundy px-6 py-3.5 font-body text-sm tracking-wide text-ivory transition-all active:scale-[0.98] hover:bg-burgundy-light disabled:opacity-60"
            >
              {isSubmitting ? "Slanje..." : "Pošalji poruku"}
            </button>

            {!FORM_ENDPOINT && (
              <p className="text-center text-xs text-text-muted italic">
                Preview mod — forma je spremna za Formspree integraciju
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
