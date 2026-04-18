import { Button } from "@/components/ui/button";
import { ArrowRight, Award } from "lucide-react";
import heroImg from "@/assets/hero-campus.jpg";

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Campus de l'IUGET au coucher du soleil"
        width={1920}
        height={1280}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="container relative z-10 pt-28 pb-20">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 backdrop-blur-md mb-8">
            <Award className="h-4 w-4 text-secondary" />
            <span className="text-sm text-primary-foreground/90 font-medium">Accréditée DASCA · Plus de 10 ans d'excellence</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.05] mb-6">
            Façonnez votre avenir à l'<span className="text-gradient-gold">IUGET</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/85 max-w-2xl mb-10 leading-relaxed">
            Une éducation futuriste de haute qualité, adaptée aux défis du monde.
            Rejoignez l'Institut Universitaire du Golfe de Guinée et révélez votre potentiel.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="#enroll">
                Commencer ma pré-inscription
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="outlineHero" size="xl" asChild>
              <a href="#programs">Découvrir nos programmes</a>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-xl">
            {[
              { n: "10+", l: "Années d'excellence" },
              { n: "25+", l: "Filières" },
              { n: "5 000+", l: "Diplômés" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-serif text-3xl md:text-4xl font-bold text-secondary">{s.n}</div>
                <div className="text-xs md:text-sm text-primary-foreground/80 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-primary-foreground/70">
        <span className="text-xs uppercase tracking-widest">Découvrir</span>
        <div className="w-px h-12 bg-primary-foreground/40 animate-pulse" />
      </div>
    </section>
  );
};
