import { Briefcase, Cpu, HeartPulse, Scale, Megaphone, Wrench, ArrowUpRight } from "lucide-react";

const programs = [
  { icon: Briefcase, title: "Sciences de gestion", desc: "Management, Comptabilité, Finance, Marketing, RH, Logistique.", level: "Licence · Master" },
  { icon: Cpu, title: "Informatique & Numérique", desc: "Génie logiciel, Réseaux, Cybersécurité, Data Science, IA.", level: "Licence · Master" },
  { icon: HeartPulse, title: "Sciences de la santé", desc: "Soins infirmiers, Kinésithérapie, Sage-femme, Imagerie médicale.", level: "Licence · BTS" },
  { icon: Scale, title: "Droit & Sciences politiques", desc: "Droit des affaires, Droit international, Sciences politiques.", level: "Licence · Master" },
  { icon: Megaphone, title: "Communication & Médias", desc: "Journalisme, Communication d'entreprise, Production audiovisuelle.", level: "Licence · Master" },
  { icon: Wrench, title: "Ingénierie", desc: "Génie civil, Génie électrique, Énergies renouvelables, Mécanique.", level: "Licence · Master" },
];

export const Programs = () => {
  return (
    <section id="programs" className="py-24 md:py-32 bg-gradient-to-b from-muted/40 to-background">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-secondary">Programmes</span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mt-3 mb-4">
            Des filières d'excellence
          </h2>
          <p className="text-lg text-muted-foreground">
            Choisissez parmi plus de 25 spécialités conçues pour préparer votre carrière.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p) => (
            <article
              key={p.title}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-secondary/50 shadow-card hover:shadow-elegant transition-smooth cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-gold opacity-0 group-hover:opacity-10 rounded-full blur-3xl -translate-y-12 translate-x-12 transition-smooth" />

              <div className="relative">
                <div className="h-14 w-14 rounded-xl bg-primary/5 group-hover:bg-gradient-gold flex items-center justify-center mb-6 transition-smooth">
                  <p.icon className="h-7 w-7 text-primary group-hover:text-secondary-foreground transition-smooth" />
                </div>

                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-serif text-xl font-bold text-primary group-hover:text-primary-glow transition-smooth">{p.title}</h3>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-secondary group-hover:-translate-y-1 group-hover:translate-x-1 transition-smooth" />
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                <div className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-secondary-foreground text-xs font-semibold">
                  {p.level}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
