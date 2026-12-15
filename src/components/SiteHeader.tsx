import { Link, NavLink } from "react-router-dom";

import { navItems } from "../data/profile";
import styles from "./SiteHeader.module.css";

/**
 * SiteHeader — the "EM" mark (links home) and the nav buttons.
 */
export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.mark} aria-label="Home">
        EM
      </Link>

      <nav aria-label="Main">
        <ul className={styles.nav}>
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
            >
              Home
            </NavLink>
          </li>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
