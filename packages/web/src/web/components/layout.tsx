import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, MapPin, Clock, Instagram } from "lucide-react";
import { useSite } from "../queries/catalog";
import { ScrollFx } from "./scroll-fx";
import type { SiteSettings } from "../../api/lib/defaults";

/** Applies the admin-editable theme tokens as CSS variables. */
export function ThemeApplier({ theme }: { theme?: SiteSettings["theme"] }) {
  useEffect(() => {
    if (!theme) return;
    const root = document.documentElement.style;
    root.setProperty("--bg", theme.background);
    root.setProperty("--surface", theme.surface);
    root.setProperty("--accent", theme.accent);
    root.setProperty("--blue", theme.blue);
    root.setProperty("--green", theme.green);
    root.setProperty("--red", theme.red);
    root.setProperty("--yellow", theme.yellow);
    root.setProperty("--text", theme.text);
  }, [theme]);
  return null;
}

const links = [
  { to: "/", label: "Início" },
  { to: "/cardapio", label: "Cardápio" },
  { to: "/self-service", label: "Self-service" },
  { to: "/historia", label: "História" },
  { to: "/contato", label: "Contato" },
];

export function SiteLayout({ children }: { children: ReactNode }) {
  const { data } = useSite();
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const settings = data?.settings;

  useEffect(() => setOpen(false), [location]);

  return (
    <div className="relative isolate min-h-screen flex flex-col">
      <ScrollFx />
      <ThemeApplier theme={settings?.theme} />
      <header className="sticky top-0 z-50 backdrop-blur-md bg-black/40 border-b border-white/5">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src="/images/logo-natuice.png" alt="" className="h-12 w-auto" />
            <span className="font-display text-xl md:text-2xl font-extrabold tracking-tight leading-none">
              Sorvetes <span className="text-accent">Natuice</span>
            </span>
          </Link>
          <nav className="hidden lg:flex items-center gap-7 text-[15px] font-semibold text-white/85">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`hover:text-accent transition-colors ${location === l.to ? "text-accent" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/cardapio" className="btn-gold hidden sm:inline-flex rounded-full px-5 py-2.5 font-bold text-sm">
              Peça agora
            </Link>
            <button
              className="lg:hidden p-2 rounded-lg border border-white/15"
              aria-label="Abrir menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-white/10 bg-black/80 px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="py-3 text-lg font-semibold border-b border-white/5">
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function SiteFooter() {
  const { data } = useSite();
  const s = data?.settings.store;
  return (
    <footer className="border-t border-white/10 bg-black/50 mt-20">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <img src="/images/logo-natuice.png" alt="Sorvetes Natuice" className="h-16 w-auto" />
          <p className="font-script text-accent text-xl mt-4">Felicidade em forma de sorvete!</p>
        </div>
        <div className="space-y-3 text-white/80">
          {s && (
            <>
              <p className="flex gap-3"><MapPin className="shrink-0 text-accent" size={18} /> {s.address}</p>
              <p className="flex gap-3"><Clock className="shrink-0 text-accent" size={18} /> {s.hours}</p>
              <p className="flex gap-3"><Phone className="shrink-0 text-accent" size={18} /> {s.phone}</p>
            </>
          )}
        </div>
        <div className="flex flex-col gap-3 items-start">
          {s && (
            <a href={s.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
              <Instagram size={18} /> @{s.instagram}
            </a>
          )}
          <Link to="/admin" className="text-sm text-white/50 hover:text-white mt-4">Área administrativa</Link>
        </div>
      </div>
      <div className="text-center text-xs text-white/40 pb-8">© {new Date().getFullYear()} Sorvetes Natuice</div>
    </footer>
  );
}

export function SectionHeading({ eyebrow, title, align = "left" }: { eyebrow?: string; title: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {eyebrow && (
        <div className="flex items-center gap-3 mb-3 eyebrow">
          <span className="h-px w-8 bg-accent" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl md:text-5xl font-extrabold">{title}</h2>
    </div>
  );
}
