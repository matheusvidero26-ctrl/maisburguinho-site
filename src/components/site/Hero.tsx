import hero from "@/assets/hero-mini-burgers.jpg";
import { Button } from "@/components/ui/button";
import { business, formatBRL, WEEKDAY_PRICE } from "@/lib/business";
import { MapPin, MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section id="topo" className="relative flex min-h-[92vh] items-center overflow-hidden pt-20">
      <img
        src={hero}
        alt="Mini-hambúrgueres com cheddar derretido"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      <div className="absolute inset-0 bg-hero-fade" />
      <div className="absolute inset-0 bg-fade-bottom" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cheese/40 bg-ink/60 px-4 py-1.5 font-condensed text-sm font-bold uppercase tracking-widest text-cheese">
            <MapPin className="size-4" /> Unidade {business.unit} · Zona Norte SP
          </p>
          <h1 className="text-6xl uppercase sm:text-7xl lg:text-8xl">
            Rodízio de
            <br />
            <span className="text-cheese">mini</span>{" "}
            <span className="text-outline">burgers</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground sm:text-xl">
            Entradas, hot dogs e uma fila sem fim de mini-hambúrgueres — inclusive vegetarianos. Pode
            pedir mais um. E mais um.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild variant="cheese" size="xl">
              <a href="#rodizio">Ver valores</a>
            </Button>
            <Button asChild variant="bone" size="xl">
              <a href={business.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle /> Reservar
              </a>
            </Button>
          </div>
          <p className="mt-8 font-condensed text-sm font-bold uppercase tracking-widest text-muted-foreground">
            A partir de <span className="text-2xl text-bone">{formatBRL(WEEKDAY_PRICE)}</span> por pessoa
          </p>
        </div>
      </div>
    </section>
  );
}
