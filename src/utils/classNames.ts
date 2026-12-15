/**
 * classNames — joins CSS class names, skipping anything falsy.
 *
 *   classNames(styles.tile, isActive && styles.active, props.className)
 *   → "tile active extra"   (parts that are false/undefined are dropped)
 *
 * Tiny helper so we don't need an extra library.
 */
export function classNames(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
