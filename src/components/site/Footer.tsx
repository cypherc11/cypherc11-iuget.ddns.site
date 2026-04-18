import { GraduationCap, MapPin, Mail, Phone, Facebook, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground pt-20 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_0%,hsl(43_85%_58%),transparent_60%)]" />
      <div className="container relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="h-10 w-10 rounded-lg bg-gradient-gold flex items-center justify-center shadow-gold">
                <GraduationCap className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <div className="font-serif text-xl font-bold">IUGET</div>
                <div className="text-[10px] uppercase tracking-widest text-primary-foreground/70">Excellence académique</div>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed mb-5">
              Institut Universitaire du Golfe de Guinée — formez-vous aux métiers de demain.
            </p>
            <div className="flex gap-3">
              {[Facebook, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 rounded-lg bg-primary-foreground/10 hover:bg-secondary hover:text-secondary-foreground flex items-center justify-center transition-smooth" aria-label="Réseau social">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-5">Navigation</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/75">
              {[
                ["#about", "À propos"],
                ["#programs", "Programmes"],
                ["#campus", "Vie de campus"],
                ["#enroll", "Pré-inscription"],
              ].map(([h, l]) => (
                <li key={h}><a href={h} className="hover:text-secondary transition-smooth">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-5">Filières</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/75">
              {["Sciences de gestion", "Informatique", "Santé", "Droit", "Ingénierie"].map((f) => (
                <li key={f}><a href="#programs" className="hover:text-secondary transition-smooth">{f}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-5">Contact</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/75">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-secondary flex-shrink-0" />
                <span>Douala, Cameroun</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-secondary flex-shrink-0" />
                <span>+237 6 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-secondary flex-shrink-0" />
                <span>contact@iuget.cm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} IUGET — Institut Universitaire du Golfe de Guinée. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-secondary transition-smooth">Mentions légales</a>
            <a href="#" className="hover:text-secondary transition-smooth">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
