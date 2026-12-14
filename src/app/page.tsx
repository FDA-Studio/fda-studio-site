import type { Metadata } from "next";
import { World, WorldCopy } from "@/components/world/World";
import { Creations } from "@/components/home/Creations";
import { Offres } from "@/components/home/Offres";
import { FinalCTA } from "@/components/home/FinalCTA";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Agence web et IA à Tours : sites internet, applications, intelligence artificielle",
    description: site.description,
    path: "/",
    keywords: ["agence web Tours", "création site internet Tours", "agence IA Tours", "développement application Tours", "agence digitale Indre-et-Loire", "création de site internet", "agence IA", "intégration intelligence artificielle entreprise", "agent vocal IA", "chatbot entreprise", "automatisation IA", "création application mobile", "développement jeux vidéo"],
  }),
  title: { absolute: "Agence web à Tours, Orléans, Le Mans, Blois | FDA Studio" },
  // Vérification de la fiche FDA Studio dans le Business Hub de ChatGPT (OpenAI).
  other: { "business-profile-verification": "VXpUpLuconOveTFBHssDgdU6WoRgwNsa-VkIpFsNZJU" },
};

export default function HomePage() {
  return (
    <>
      <WorldCopy />
      <World />
      <Offres />
      <Creations compact />
      <FinalCTA compact />
    </>
  );
}
