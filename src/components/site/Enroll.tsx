import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export const Enroll = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Pré-inscription reçue !",
      description: "Notre équipe vous contactera sous 48h.",
    });
  };

  return (
    <section id="enroll" className="py-24 md:py-32 bg-gradient-to-b from-background to-muted/40">
      <div className="container">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 rounded-3xl shadow-elegant overflow-hidden border border-border">
          {/* Left: pitch */}
          <div className="bg-gradient-navy text-primary-foreground p-10 md:p-12 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-secondary/30 rounded-full blur-3xl" />
            <div className="relative">
              <span className="text-sm font-semibold uppercase tracking-widest text-secondary">Pré-inscription</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6 leading-tight">
                Démarrez votre parcours dès aujourd'hui
              </h2>
              <p className="text-primary-foreground/80 mb-8 leading-relaxed">
                Remplissez ce formulaire et un conseiller pédagogique vous contactera
                pour finaliser votre inscription et répondre à toutes vos questions.
              </p>

              <ul className="space-y-3">
                {[
                  "Réponse sous 48h ouvrées",
                  "Accompagnement personnalisé",
                  "Conseil sur la filière idéale",
                  "Informations sur les bourses",
                ].map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span className="text-sm text-primary-foreground/90">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-card p-10 md:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="h-20 w-20 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold mb-6">
                  <CheckCircle2 className="h-10 w-10 text-secondary-foreground" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-primary mb-3">Merci !</h3>
                <p className="text-muted-foreground max-w-sm">
                  Votre demande a bien été enregistrée. Notre équipe vous recontactera très prochainement.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstname">Prénom *</Label>
                    <Input id="firstname" required placeholder="Jean" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastname">Nom *</Label>
                    <Input id="lastname" required placeholder="Mbarga" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" required placeholder="vous@exemple.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone *</Label>
                  <Input id="phone" type="tel" required placeholder="+237 6XX XX XX XX" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="program">Filière souhaitée *</Label>
                  <Select required>
                    <SelectTrigger id="program">
                      <SelectValue placeholder="Sélectionnez une filière" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gestion">Sciences de gestion</SelectItem>
                      <SelectItem value="info">Informatique & Numérique</SelectItem>
                      <SelectItem value="sante">Sciences de la santé</SelectItem>
                      <SelectItem value="droit">Droit & Sciences politiques</SelectItem>
                      <SelectItem value="com">Communication & Médias</SelectItem>
                      <SelectItem value="ing">Ingénierie</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  <Send className="h-4 w-4" />
                  Envoyer ma demande
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  En soumettant, vous acceptez d'être contacté par l'IUGET.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
