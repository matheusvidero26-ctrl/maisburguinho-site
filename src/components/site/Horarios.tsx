import { openingHours, rodizioPrice, formatBRL } from "@/lib/business";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

// Começa na terça, que é o primeiro dia de funcionamento da semana.
const order = [2, 3, 4, 5, 6, 0, 1];

export function Horarios() {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(new Date().getDay()), []);

  return (
    <section id="horarios" className="bg-bone py-28 text-ink">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="font-condensed text-sm font-bold uppercase tracking-[0.3em] text-ink/60">
            Horário de funcionamento
          </p>
          <h2 className="mt-3 text-5xl uppercase sm:text-6xl">
            Quando bater
            <br />a fome
          </h2>
          <p className="mt-6 max-w-sm text-lg text-ink/70">
            Abrimos de terça a domingo. Fim de semana tem almoço a partir do meio-dia.
          </p>
        </div>

        <ul className="divide-y-2 divide-dashed divide-ink/20 border-y-2 border-ink">
          {order.map((d) => {
            const { day, hours } = openingHours[d]!;
            const price = rodizioPrice(d);
            const isToday = today === d;
            return (
              <li
                key={day}
                className={cn(
                  "flex items-center justify-between gap-4 px-4 py-5 transition-colors",
                  isToday && "rounded-xl bg-cheese",
                )}
              >
                <span className="flex items-center gap-3 font-display text-2xl uppercase">
                  {day}
                  {isToday && (
                    <span className="rounded-full bg-ink px-3 py-1 font-condensed text-xs tracking-widest text-bone">
                      Hoje
                    </span>
                  )}
                </span>
                <span className="text-right">
                  <span className={cn("block font-condensed text-2xl font-bold", !hours && "text-ink/40")}>
                    {hours ?? "Fechado"}
                  </span>
                  {price && <span className="text-sm text-ink/60">Rodízio {formatBRL(price)}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
