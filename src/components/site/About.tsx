import { Target, Compass, Sparkles, Globe2 } from "lucide-react";
import classroom from "@/assets/students-classroom.jpg";

const pillars = [
  { icon: Target, title: "Notre mission", text: "Offrir une éducation futuriste de haute qualité, adaptée aux défis d'un monde en mutation." },
  { icon: Compass, title: "Nos ambitions", text: "Une formation académique excellente, variée et structurée autour des enjeux contemporains." },
  { icon: Sparkles, title: "Notre vision", text: "Former les leaders de demain — innovants, responsables et ouverts au monde." },
  { icon: Globe2, title: "Ouverture internationale", text: "Partenariats stratégiques et accréditations reconnues à l'international (DASCA)." },
];

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-gold rounded-2xl opacity-20 blur-2xl" />
            <img
              src={classroom}
              alt="Étudiants en cours à l'IUGET"
              width={1280}
              height={896}
              loading="lazy"
              className="relative rounded-2xl shadow-elegant w-full object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-8 -right-4 md:-right-8 bg-card p-6 rounded-xl shadow-elegant border border-border max-w-xs">
              <div className="font-serif text-3xl font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground mt-1">de nos diplômés trouvent un emploi dans les 6 mois</div>
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-secondary">À propos</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mt-3 mb-6 leading-tight">
              Pourquoi choisir l'IUGET ?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Depuis plus d'une décennie, l'Institut Universitaire du Golfe de Guinée forme
              des professionnels d'exception, prêts à relever les défis d'un monde en pleine transformation.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {pillars.map((p) => (
                <div key={p.title} className="group p-5 rounded-xl bg-muted/40 hover:bg-card hover:shadow-card transition-smooth border border-transparent hover:border-border">
                  <div className="h-11 w-11 rounded-lg bg-gradient-gold flex items-center justify-center mb-4 shadow-gold group-hover:scale-110 transition-smooth">
                    <p.icon className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-primary mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
