import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import WorkHighlights from "@/components/WorkHighlights";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WorkHighlights />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
