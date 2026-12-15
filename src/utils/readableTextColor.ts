/**
 * readableTextColor — picks dark or light text for a given background color,
 * so a card stays readable whether you choose a pale or a deep color.
 *
 * Works with hex codes ("#6ec6ff" or "#6cf"). Anything else (like "tomato")
 * falls back to dark text.
 */

export function readableTextColor(background: string): string {
  const DARK = "#141414";
  const LIGHT = "#f2f2f2";

  // Expand "#abc" to "#aabbcc", then pull out the three channels.
  const hex = background.replace("#", "");
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return DARK;

  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);

  // Perceived brightness (0 = black, 255 = white). Above ~150 → use dark text.
  const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
  return brightness > 150 ? DARK : LIGHT;
}