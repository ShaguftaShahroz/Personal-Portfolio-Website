import { experiences } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import WorkCard from "./WorkCard";

export default function WorkHighlights() {
  return (
    <section
      id="work"
      className="scroll-mt-24 bg-[var(--bg-sunken)] px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <div className="grid gap-5 sm:grid-cols-2">
          {experiences.map((experience, i) => (
            <Reveal key={`${experience.company}-${experience.dates}`} delay={(i % 2) * 90} className="scroll-in">
              <WorkCard experience={experience} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
