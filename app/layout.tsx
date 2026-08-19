import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Serif_4 } from "next/font/google";
import BookNavigation from "@/components/layout/BookNavigation";
import PageTransition from "@/components/layout/PageTransition";
import SiteHeader from "@/components/layout/SiteHeader";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Franka Miličić — Pijanistica i pedagoškinja",
    template: "%s | Franka Miličić",
  },
  description:
    "Satovi klavira u Zagrebu s Frankom Miličić — pijanisticom i pedagoškinjom. Individualni pristup za djecu i odrasle.",
  openGraph: {
    title: "Franka Miličić — Pijanistica i pedagoškinja",
    description: "Satovi klavira u Zagrebu s individualnim pristupom.",
    locale: "hr_HR",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${cormorant.variable} ${sourceSerif.variable} h-full`}
    >
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-burgundy focus:px-4 focus:py-2 focus:text-ivory"
        >
          Preskoči na sadržaj
        </a>
        <SiteHeader />
        <PageTransition>{children}</PageTransition>
        <BookNavigation />
      </body>
    </html>
  );
}
