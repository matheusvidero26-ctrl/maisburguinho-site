import logo from "@/assets/mais-burguinho-logo.png";
import { business } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center md:flex-row md:text-left">
        <div className="flex items-center gap-4">
          <img src={logo.url} alt="" width={56} height={56} loading="lazy" className="size-14 rounded-full" />
          <div>
            <p className="font-display text-lg uppercase">Mais Burguinho</p>
            <p className="text-sm text-muted-foreground">{business.address}</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Mais Burguinho · {business.instagram}
        </p>
      </div>
    </footer>
  );
}
