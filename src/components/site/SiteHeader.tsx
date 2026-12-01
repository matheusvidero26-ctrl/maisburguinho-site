import logo from "@/assets/mais-burguinho-logo.png";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";
import { MessageCircle } from "lucide-react";

const links = [
  { href: "#rodizio", label: "Rodízio" },
  { href: "#horarios", label: "Horários" },
  { href: "#onde", label: "Onde estamos" },
  { href: "#contato", label: "Contato" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5">
        <a href="#topo" className="flex items-center gap-3">
          <img src={logo.url} alt="Logo Mais Burguinho" width={48} height={48} className="size-12 rounded-full" />
          <span className="font-display text-xl uppercase leading-none">
            Mais <span className="text-cheese">Burguinho</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-condensed text-sm font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:text-cheese"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="cheese" size="sm" className="h-10 px-5">
          <a href={business.whatsappHref} target="_blank" rel="noreferrer">
            <MessageCircle /> WhatsApp
          </a>
        </Button>
      </div>
    </header>
  );
}
