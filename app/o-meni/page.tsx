import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "O meni",
  description:
    "Upoznajte Franku Miličić — pijanisticu i pedagoškinju iz Zagreba s bogatim glazbenim iskustvom.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col bg-ivory">
      <AboutContent />
    </main>
  );
}
