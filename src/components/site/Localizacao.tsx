import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";
import { Instagram, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";

export function Localizacao() {
  const contacts = [
    { icon: MapPin, label: "Endereço", value: business.address, href: business.mapsHref },
    { icon: Phone, label: "Telefone", value: business.phone, href: business.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: business.whatsapp, href: business.whatsappHref },
    { icon: Instagram, label: "Instagram", value: business.instagram, href: business.instagramHref },
  ];

  return (
    <section id="onde" className="mx-auto max-w-7xl px-5 py-28">
      <div className="mb-14 max-w-2xl">
        <p className="font-condensed text-sm font-bold uppercase tracking-[0.3em] text-cheese">Onde estamos</p>
        <h2 className="mt-3 text-5xl uppercase sm:text-6xl">Vem pro Imirim</h2>
      </div>

      <div id="contato" className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          {contacts.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-cheese"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted text-cheese transition-colors group-hover:bg-cheese group-hover:text-ink">
                <Icon className="size-5" />
              </span>
              <span>
                <span className="block font-condensed text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {label}
                </span>
                <span className="mt-1 block text-lg font-semibold">{value}</span>
              </span>
            </a>
          ))}
          <Button asChild variant="cheese" size="xl" className="mt-2">
            <a href={business.mapsHref} target="_blank" rel="noreferrer">
              <Navigation /> Como chegar
            </a>
          </Button>
        </div>

        <div className="stitch min-h-[420px] overflow-hidden rounded-3xl border border-border bg-card p-3">
          <iframe
            title="Mapa Mais Burguinho Imirim"
            src={business.mapsEmbed}
            className="h-full min-h-[400px] w-full rounded-2xl grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
