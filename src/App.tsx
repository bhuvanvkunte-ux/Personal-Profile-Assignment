import { AuroraBackground } from "./components/effects/Background";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { SkipLink } from "./components/layout/SkipLink";
import { About } from "./components/sections/About";
import { Certifications } from "./components/sections/Certifications";
import { Contact } from "./components/sections/Contact";
import { CTA } from "./components/sections/CTA";
import { Education } from "./components/sections/Education";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";

export default function App() {
  return (
    <>
      <SkipLink />
      <AuroraBackground />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
