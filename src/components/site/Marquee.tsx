const words = ["Mini burgers", "Hot dogs", "Entradas", "Opções veggie", "Rodízio à vontade", "Imirim"];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="-rotate-1 overflow-hidden border-y-4 border-ink bg-cheese py-4 text-ink">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl uppercase">
            {w} <span aria-hidden>●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
