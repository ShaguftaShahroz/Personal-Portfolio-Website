import type { Metadata } from "next";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import SiteNav from "@/components/SiteNav";
import Skills from "@/components/Skills";
import WorkHighlights from "@/components/WorkHighlights";

export const metadata: Metadata = {
  title: "Work",
  description:
    "The engineering side of Shagufta Shahroz \u2014 backend systems, distributed systems, and payments work across Goldman Sachs, Visa, PhonePe, and Trustt.",
};

export default function WorkPage() {
  return (
    <>
      <SiteNav />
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
