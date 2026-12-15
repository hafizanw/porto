import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Research from "@/components/sections/Research";
import TechStack from "@/components/sections/TechStack";
import SectionMotion from "@/components/ui/SectionMotion";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:fixed focus:top-3 focus:left-4 focus:z-20 focus:not-sr-only focus:rounded-md focus:bg-foreground focus:px-4 focus:py-3 focus:text-background">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Experience />
        <TechStack />
        <Projects />
        <Research />
        <Education />
        <Contact />
      </main>
      <Footer />
      <SectionMotion />
    </>
  );
}
