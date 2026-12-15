import { useState, type CSSProperties } from "react";

import type { ImageRef } from "../types";
import { classNames } from "../utils/classNames";
import styles from "./ImageSlot.module.css";

/** Prefixes root-relative paths ("/images/a.png") with the site's base path. */
function resolveSrc(src: string): string {
  return src.startsWith("/") ? process.env.PUBLIC_URL + src : src;
}
/* ──────────────────────────────────────────────────────────────────────── */

interface ImageSlotProps {
  /** The image, if you have one yet. Missing `src` shows a placeholder. */
  image?: ImageRef;
  /** Accessible description used when `image` is not provided. */
  fallbackAlt: string;
  /** Text shown inside the placeholder, e.g. "Cover" or "Poster". */
  label: string;
  /** CSS aspect-ratio, e.g. "1", "2 / 3" or "16 / 11". Omit to fill the parent. */
  ratio?: string;
  className?: string;
}

/**
 * ImageSlot — shows a real image when you have one, or a labelled grey box
 * when you don't. If the image file can't be loaded (wrong path, typo), it
 * falls back to the placeholder and logs the bad path to the console.
 */
export default function ImageSlot({ image, fallbackAlt, label, ratio, className }: ImageSlotProps) {
  // Remembers which src failed to load, so we stop trying to show it.
  const [failedSrc, setFailedSrc] = useState<string | undefined>();

  // aspect-ratio varies per use, so it is applied as an inline style.
  const style: CSSProperties | undefined = ratio ? { aspectRatio: ratio } : undefined;

  const showImage = Boolean(image?.src) && image?.src !== failedSrc;

  if (showImage && image?.src) {
    return (
      <div className={classNames(styles.slot, className)} style={style}>
        <img
          className={styles.img}
          /* ── EDIT 2: wrap the src in resolveSrc(...) ─────────────────── */
          src={resolveSrc(image.src)}
          alt={image.alt}
          onError={() => {
            console.warn(`Image failed to load: ${image.src}`);
            setFailedSrc(image.src);
          }}
        />
      </div>
    );
  }

  // Placeholder: role="img" + aria-label keeps it meaningful to screen readers.
  return (
    <div
      className={classNames(styles.slot, className)}
      style={style}
      role="img"
      aria-label={image?.alt ?? fallbackAlt}
    >
      {label}
    </div>
  );
}