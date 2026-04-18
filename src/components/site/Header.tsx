import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { GraduationCap, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "À propos" },
  { href: "#programs", label: "Programmes" },
  { href: "#campus", label: "Campus" },
  { href: "#testimonials", label: "Témoignages" },
  { href: "#contact", label: "Contact" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-smooth",
        scrolled
          ? "bg-background/85 backdrop-blur-lg shadow-card border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav className="container flex items-center justify-between h-20">
        <a href="#top" className="flex items-center gap-2 group">
          <div className={cn(
            "h-10 w-10 rounded-lg bg-gradient-gold flex items-center justify-center shadow-gold transition-smooth group-hover:scale-105",
          )}>
            <GraduationCap className="h-6 w-6 text-secondary-foreground" />
          </div>
          <div className="leading-tight">
            <div className={cn("font-serif text-xl font-bold", scrolled ? "text-primary" : "text-primary-foreground")}>IUGET</div>
            <div className={cn("text-[10px] uppercase tracking-widest", scrolled ? "text-muted-foreground" : "text-primary-foreground/75")}>Excellence académique</div>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "text-sm font-medium transition-smooth hover:text-secondary",
                  scrolled ? "text-foreground" : "text-primary-foreground/90"
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button variant="hero" size="default" asChild>
            <a href="#enroll">Pré-inscription</a>
          </Button>
        </div>

        <button
          className={cn("lg:hidden p-2 rounded-md", scrolled ? "text-foreground" : "text-primary-foreground")}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-background border-t border-border shadow-card">
          <ul className="container flex flex-col py-4 gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 px-2 text-foreground hover:text-secondary font-medium"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button variant="hero" className="w-full" asChild>
                <a href="#enroll" onClick={() => setOpen(false)}>Pré-inscription</a>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
