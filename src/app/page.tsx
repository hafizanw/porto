import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import { profile } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Navbar email={profile.email} />
      <main>
        <Hero />
        <About />
        <Experience />
        <TechStack />
        <Projects />
        <Education />
      </main>
    </>
  );
}
