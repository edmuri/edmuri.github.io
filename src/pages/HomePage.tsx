import { Link } from "react-router-dom";

import ContactLink from "../components/ContactLink";
import { navItems, profile } from "../data/profile";
import styles from "./HomePage.module.css";

/**
 * HomePage ("/") — full-screen landing page.
 *
 * Left column:  name, role, location, welcome line (with blinking cursor)
 *               and your contact links.
 * Right column: numbered buttons that link to the other pages.
 *
 * All text comes from src/data/profile.ts.
 */
export default function HomePage() {
  return (
    <div className={styles.screen}>
      <div className={styles.inner}>
        {/* ---------- Left: intro ---------- */}
        <section className={styles.intro}>
          <p className={styles.eyebrow}> </p>

          <h1 className={styles.name}>{profile.name}</h1>
          {/* Outlined (transparent fill + text stroke) role headline */}
          <p className={styles.role}>{profile.title}</p>
          <p className={styles.location}>{profile.location}</p>

          <p className={styles.welcome}>
            {profile.welcome}
            {/* Decorative blinking block cursor; animated in the CSS file */}
            <span className={styles.cursor} aria-hidden="true" />
          </p>

          <ul className={styles.contacts}>
            {profile.contacts.map((contact) => (
              <li key={contact.href}>
                <ContactLink {...contact} />
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Right: numbered navigation buttons ---------- */}
        <nav className={styles.nav} aria-label="Sections">
          {navItems.map((item, index) => (
            <Link key={item.path} to={item.path} className={styles.button}>
              {/* index + 1 → "01", "02"... padStart adds the leading zero */}
              <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <span>{item.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
