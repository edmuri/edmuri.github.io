import type { CSSProperties } from "react";

import type { MediaItem } from "../types";
import ImageSlot from "./ImageSlot";
import styles from "./MediaStrip.module.css";

interface MediaStripProps {
  items: MediaItem[];
  /** "1" for square album covers, "2 / 3" for movie posters. */
  ratio: string;
  /** Placeholder text shown until an image is added, e.g. "Cover". */
  slotLabel: string;
  /** Show the subtitle (artist/year) under each title. */
  showSubtitle?: boolean;
  /** Force exactly this many columns. Omit to fit as many as the tile allows. */
  columns?: number;
}

/**
 * MediaStrip — a grid of image cards (albums or movies).
 * By default it fits as many ~90px columns as the tile allows and wraps extra
 * items onto new rows. Long titles are cut off with "…" to keep rows tidy.
 */
export default function MediaStrip({
  items,
  ratio,
  slotLabel,
  showSubtitle = false,
  columns,
}: MediaStripProps) {
  // Only set an inline grid when a fixed column count was requested;
  // otherwise the CSS file's auto-fill rule applies.
  const style: CSSProperties | undefined = columns
    ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }
    : undefined;

  return (
    <ol className={styles.strip} style={style}>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          <ImageSlot
            image={item.image}
            fallbackAlt={`${slotLabel}: ${item.title}`}
            label={slotLabel}
            ratio={ratio}
            className={styles.image}
          />
          <p className={styles.title} title={item.title}>
            {item.title}
          </p>
          {showSubtitle && <p className={styles.subtitle}>{item.subtitle}</p>}
        </li>
      ))}
    </ol>
  );
}