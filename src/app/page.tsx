import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Fullstack } from "@/components/Fullstack";
import { Contact, Footer } from "@/components/Contact";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { landings, websites } from "@/data/content";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects id="websites" kicker="Selected work" title="Complete website projects" items={websites}
          intro="Full websites I designed and built, live on the web." />
        <Fullstack />
        <Projects id="landing" kicker="Campaign & service" title="Complete landing pages" items={landings}
          intro="Focused, conversion-minded pages for services and products." />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
