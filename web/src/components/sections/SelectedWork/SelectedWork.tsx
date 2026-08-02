import { EditorialHeading } from "@/components/primitives/EditorialHeading";
import { ProjectStory } from "@/components/primitives/ProjectStory";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { experience } from "@/content/experience";
import { selectedWork } from "@/content/selectedWork";

export function SelectedWork() {
  const flagship = selectedWork.find((c) => c.size === "flagship")!;
  const standard = selectedWork.filter((c) => c.size !== "flagship");

  const roleFor = (roleId: string) => experience.find((r) => r.id === roleId)!;

  return (
    <section id="work" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-24 md:px-16 md:py-32">
      <Reveal className="mb-16 max-w-2xl">
        <SectionLabel>Selected work</SectionLabel>
        <EditorialHeading>The question, the mess, and the approach.</EditorialHeading>
      </Reveal>

      <Reveal className="mb-8">
        <ProjectStory caseStory={flagship} role={roleFor(flagship.roleId)} />
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {standard.map((caseStory, i) => (
          <Reveal key={caseStory.id} delay={i * 0.08}>
            <ProjectStory caseStory={caseStory} role={roleFor(caseStory.roleId)} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
