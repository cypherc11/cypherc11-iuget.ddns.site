import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Aïcha N.",
    role: "Diplômée Master Finance · 2023",
    text: "L'IUGET m'a offert bien plus qu'un diplôme : une ouverture d'esprit, un réseau et la confiance pour entreprendre. Aujourd'hui, je dirige ma propre fintech.",
  },
  {
    name: "Jean-Marc K.",
    role: "Ingénieur logiciel · Promo 2022",
    text: "Des enseignants passionnés, un campus moderne et une vraie pédagogie tournée vers la pratique. J'ai été embauché avant même la fin de mes études.",
  },
  {
    name: "Sandra T.",
    role: "Étudiante en Communication · L3",
    text: "L'ambiance est incroyable, on se sent soutenu. Les projets concrets et les stages m'ont permis de découvrir ma vocation.",
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-secondary">Témoignages</span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mt-3 mb-4">
            Ils ont choisi l'IUGET
          </h2>
          <p className="text-lg text-muted-foreground">
            Découvrez les parcours inspirants de nos étudiants et diplômés.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="relative p-8 rounded-2xl bg-gradient-to-br from-card to-muted/40 border border-border shadow-card hover:shadow-elegant transition-smooth"
            >
              <Quote className="h-10 w-10 text-secondary/40 mb-4" />
              <blockquote className="text-foreground/90 leading-relaxed mb-6 italic">
                "{t.text}"
              </blockquote>
              <figcaption className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="h-11 w-11 rounded-full bg-gradient-navy flex items-center justify-center text-primary-foreground font-serif font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-primary">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
