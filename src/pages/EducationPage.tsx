import CertificationCard from "../components/CertificationCard";
import DegreeItem from "../components/DegreeItem";
import PageHeading from "../components/PageHeading";
import SectionLabel from "../components/SectionLabel";
import { certifications, degrees } from "../data/education";
import styles from "./EducationPage.module.css";

/**
 * EducationPage ("/education")
 */
export default function EducationPage() {
  return (
    <>
      <PageHeading title="Education" label="Academics + Certifications" />

      <section>
        {degrees.map((degree) => (
          <DegreeItem key={degree.id} degree={degree} />
        ))}
      </section>

      <section>
        <SectionLabel spaced>Certifications</SectionLabel>
        <div className={styles.certGrid}>
          {certifications.map((certification) => (
            <CertificationCard key={certification.id} certification={certification} />
          ))}
        </div>
      </section>
    </>
  );
}
