import { useEffect } from "react";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Programs } from "@/components/site/Programs";
import { Campus } from "@/components/site/Campus";
import { Testimonials } from "@/components/site/Testimonials";
import { Enroll } from "@/components/site/Enroll";
import { Footer } from "@/components/site/Footer";

const Index = () => {
  useEffect(() => {
    document.title = "IUGET — Institut Universitaire du Golfe de Guinée | Excellence académique";
    const meta = document.querySelector('meta[name="description"]');
    const content =
      "Rejoignez l'IUGET, université d'excellence au Cameroun : 25+ filières en gestion, informatique, santé, droit, ingénierie. Pré-inscription en ligne.";
    if (meta) meta.setAttribute("content", content);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = content;
      document.head.appendChild(m);
    }
    // canonical
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = window.location.origin + "/";
  }, []);

  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Programs />
      <Campus />
      <Testimonials />
      <Enroll />
      <Footer />
    </main>
  );
};

export default Index;
