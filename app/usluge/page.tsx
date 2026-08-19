import type { Metadata } from "next";
import ServicesGrid from "@/components/services/ServicesGrid";

export const metadata: Metadata = {
  title: "Usluge",
  description:
    "Individualni satovi klavira za djecu i odrasle, priprema za natjecanja i besplatni probni sat.",
};

export default function ServicesPage() {
  return (
    <main className="flex flex-1 flex-col bg-ivory">
      <ServicesGrid />
    </main>
  );
}
