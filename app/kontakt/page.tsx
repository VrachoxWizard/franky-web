import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { contactContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktirajte Franku Miličić za satove klavira u Zagrebu.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col bg-ivory">
      <div
        id="main-content"
        className="page-shell mx-auto grid w-full max-w-6xl flex-1 gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10"
      >
        <div>
          <p className="font-display text-xs tracking-[0.25em] text-gold uppercase sm:text-sm sm:tracking-[0.3em]">
            Javite se
          </p>
          <h1 className="mt-2 font-display text-3xl text-burgundy sm:text-4xl md:text-5xl">
            {contactContent.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-text-muted sm:mt-4 sm:text-base">
            {contactContent.subtitle}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-1">
            <div className="rounded-sm border border-burgundy/8 bg-white/40 p-4 sm:p-0 sm:border-0 sm:bg-transparent">
              <dt className="font-display text-xs tracking-wide text-gold uppercase">
                E-mail
              </dt>
              <dd className="mt-1 break-all text-sm text-burgundy sm:text-base">
                <a
                  href={`mailto:${contactContent.info.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {contactContent.info.email}
                </a>
              </dd>
            </div>
            <div className="rounded-sm border border-burgundy/8 bg-white/40 p-4 sm:p-0 sm:border-0 sm:bg-transparent">
              <dt className="font-display text-xs tracking-wide text-gold uppercase">
                Lokacija
              </dt>
              <dd className="mt-1 text-sm text-burgundy sm:text-base">
                {contactContent.info.location}
              </dd>
            </div>
            <div className="rounded-sm border border-burgundy/8 bg-white/40 p-4 sm:p-0 sm:border-0 sm:bg-transparent">
              <dt className="font-display text-xs tracking-wide text-gold uppercase">
                Instagram
              </dt>
              <dd className="mt-1 text-sm text-burgundy sm:text-base">
                {contactContent.info.instagram}
              </dd>
            </div>
            <div className="rounded-sm border border-burgundy/8 bg-white/40 p-4 sm:p-0 sm:border-0 sm:bg-transparent">
              <dt className="font-display text-xs tracking-wide text-gold uppercase">
                Vrijeme odgovora
              </dt>
              <dd className="mt-1 text-sm text-text-muted sm:text-base">
                {contactContent.info.responseTime}
              </dd>
            </div>
          </dl>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}
