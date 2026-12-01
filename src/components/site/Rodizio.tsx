import mesa from "@/assets/rodizio-mesa.jpg";
import { formatBRL, WEEKDAY_PRICE, WEEKEND_PRICE } from "@/lib/business";
import { Check, X } from "lucide-react";

const included = ["Entradas", "Hot dogs", "Diversos hambúrgueres do cardápio", "Opções vegetarianas"];
const extra = ["Bebidas", "Milk-shakes", "Sobremesas"];

export function Rodizio() {
  return (
    <section id="rodizio" className="mx-auto max-w-7xl px-5 py-28">
      <div className="mb-14 max-w-2xl">
        <p className="font-condensed text-sm font-bold uppercase tracking-[0.3em] text-cheese">Valores</p>
        <h2 className="mt-3 text-5xl uppercase sm:text-6xl">Quanto custa a festa</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <article className="stitch rounded-3xl bg-card p-10 shadow-card">
          <p className="font-condensed text-lg font-bold uppercase tracking-widest text-muted-foreground">
            Terça a quinta
          </p>
          <p className="mt-4 font-display text-6xl sm:text-7xl">{formatBRL(WEEKDAY_PRICE)}</p>
          <p className="mt-3 text-muted-foreground">por pessoa</p>
        </article>
        <article className="stitch-ink rounded-3xl bg-cheese p-10 text-ink shadow-cheese">
          <p className="font-condensed text-lg font-bold uppercase tracking-widest text-ink/70">
            Sexta a domingo e feriados
          </p>
          <p className="mt-4 font-display text-6xl sm:text-7xl">{formatBRL(WEEKEND_PRICE)}</p>
          <p className="mt-3 text-ink/70">por pessoa</p>
        </article>
      </div>

      <div className="mt-20 grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <img
            src={mesa}
            alt="Mesa cheia de mini-hambúrgueres, hot dogs e porções"
            width={1200}
            height={1200}
            loading="lazy"
            className="aspect-square w-full rounded-[2.5rem] object-cover shadow-card"
          />
          <div className="absolute -bottom-6 -right-4 flex size-32 animate-float items-center justify-center rounded-full bg-cheese text-center font-display text-lg uppercase leading-tight text-ink shadow-cheese sm:-right-6 sm:size-40 sm:text-xl">
            Pede
            <br />
            mais!
          </div>
        </div>

        <div>
          <h3 className="text-4xl uppercase">O que está incluso</h3>
          <ul className="mt-8 space-y-4">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-4 text-xl">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cheese text-ink">
                  <Check className="size-5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl border border-border p-6">
            <p className="font-condensed text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Cobrados à parte
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {extra.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-muted-foreground"
                >
                  <X className="size-4" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
