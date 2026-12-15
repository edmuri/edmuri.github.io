import type { ReactNode } from "react";

import { classNames } from "../utils/classNames";
import styles from "./BentoTile.module.css";

interface BentoTileProps {
  /** Small grey caps label at the top of the tile. Optional. */
  title?: string;
  /** Accessible name when there is no visible `title` (e.g. the photo tile). */
  ariaLabel?: string;
  /**
   * default  = dark tile with border + offset shadow
   * inverted = white tile with dark text (used once, for the Spotify tile)
   * flush    = no inner padding, so an image can touch the border
   */
  variant?: "default" | "inverted" | "flush";
  /** Lets the page place the tile on the grid (see BeyondPage.module.css). */
  className?: string;
  children: ReactNode;
}

/**
 * BentoTile — one box in the bento grid.
 * It only handles looks; WHERE the tile sits is decided by the page via className.
 */
export default function BentoTile({
  title,
  ariaLabel,
  variant = "default",
  className,
  children,
}: BentoTileProps) {
  return (
    <section
      className={classNames(
        styles.tile,
        variant === "inverted" && styles.inverted,
        variant === "flush" && styles.flush,
        className,
      )}
      aria-label={title ? undefined : ariaLabel}
    >
      {title && <h2 className={styles.title}>{title}</h2>}
      {children}
    </section>
  );
}
