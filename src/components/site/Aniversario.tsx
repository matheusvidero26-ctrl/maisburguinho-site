import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";
import { MessageCircle } from "lucide-react";

export function Aniversario() {
  const msg = encodeURIComponent("Olá! Gostaria de saber sobre reservas para aniversário no Mais Burguinho Imirim.");
  return (
    <section className="px-5 pb-28">
      <div className="stitch-ink relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-cheese px-8 py-16 text-ink sm:px-16">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-5xl uppercase sm:text-6xl">Aniversário? A gente cuida.</h2>
          <p className="mt-5 text-lg text-ink/75">
            Reserve sua mesa para comemorar com a galera. Chama no WhatsApp para saber sobre reservas e o
            cardápio completo.
          </p>
          <Button asChild variant="ink" size="xl" className="mt-8">
            <a href={`${business.whatsappHref}?text=${msg}`} target="_blank" rel="noreferrer">
              <MessageCircle /> Falar no WhatsApp
            </a>
          </Button>
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute -right-10 -bottom-16 select-none font-display text-[16rem] leading-none text-ink/10"
        >
          +1
        </span>
      </div>
    </section>
  );
}
