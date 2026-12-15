import ExperienceItem from "../components/ExperienceItem";
import PageHeading from "../components/PageHeading";
import SectionLabel from "../components/SectionLabel";
import { experienceSections } from "../data/experience";

/**
 * ExperiencePage ("/experience")
 */
export default function ExperiencePage() {
  return (
    <>
      <PageHeading title="Experience" label="Work + Leadership" />

      {experienceSections.map((section, index) => (
        <section key={section.heading}>
          {/* The first label sits closer to the heading than the rest. */}
          <SectionLabel spaced={index > 0}>{section.heading}</SectionLabel>

          {section.entries.map((entry) => (
            <ExperienceItem key={entry.id} entry={entry} />
          ))}
        </section>
      ))}
    </>
  );
}
