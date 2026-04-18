import { Library, Wifi, Users, Trophy } from "lucide-react";
import library from "@/assets/library.jpg";
import graduation from "@/assets/graduation.jpg";

const features = [
  { icon: Library, title: "Bibliothèque moderne", desc: "Plus de 20 000 ouvrages et accès numérique." },
  { icon: Wifi, title: "Campus connecté", desc: "Wi-Fi haut débit, salles équipées et e-learning." },
  { icon: Users, title: "Vie associative", desc: "Clubs, sports, événements culturels toute l'année." },
  { icon: Trophy, title: "Excellence reconnue", desc: "Accréditations internationales et partenariats." },
];

export const Campus = () => {
  return (
    <section id="campus" className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,hsl(43_85%_58%/0.4),transparent_50%),radial-gradient(circle_at_80%_80%,hsl(222_70%_50%/0.4),transparent_50%)]" />

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-secondary">Vie de campus</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6 leading-tight">
              Un environnement <span className="text-gradient-gold">propice à la réussite</span>
            </h2>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-10">
              Étudier à l'IUGET, c'est rejoindre une communauté dynamique sur un campus moderne,
              conçu pour favoriser l'apprentissage, l'épanouissement et l'innovation.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="h-11 w-11 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0 shadow-gold">
                    <f.icon className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold mb-1">{f.title}</h3>
                    <p className="text-sm text-primary-foreground/70 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img src={library} alt="Bibliothèque" width={1280} height={896} loading="lazy" className="rounded-xl shadow-elegant aspect-[3/4] object-cover w-full" />
            <img src={graduation} alt="Cérémonie de graduation" width={1280} height={896} loading="lazy" className="rounded-xl shadow-elegant aspect-[3/4] object-cover w-full mt-12" />
          </div>
        </div>
      </div>
    </section>
  );
};
