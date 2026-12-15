import { Outlet } from "react-router-dom";

import SiteHeader from "./SiteHeader";
import styles from "./Layout.module.css";

/**
 * Layout — the shared frame for every inner page.
 *
 * <Outlet /> is where React Router drops the current page
 * (Experience, Projects, Education, Beyond). The header stays put.
 */
export default function Layout() {
  return (
    <div className={styles.shell}>
      {/* .container centers the content and applies the page gutter */}
      <div className={styles.container}>
        <SiteHeader />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
