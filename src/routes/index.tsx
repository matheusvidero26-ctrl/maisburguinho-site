import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Rodizio } from "@/components/site/Rodizio";
import { Horarios } from "@/components/site/Horarios";
import { Localizacao } from "@/components/site/Localizacao";
import { Aniversario } from "@/components/site/Aniversario";
import { SiteFooter } from "@/components/site/SiteFooter";

const title = "Mais Burguinho Imirim — Rodízio de mini-hambúrgueres";
const description =
  "Rodízio de mini-hambúrgueres no Imirim, Zona Norte de SP. Ter–Qui R$ 59,90 · Sex–Dom R$ 69,90. Entradas, hot dogs e opções vegetarianas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <Rodizio />
        <Horarios />
        <Localizacao />
        <Aniversario />
      </main>
      <SiteFooter />
    </div>
  );
}
