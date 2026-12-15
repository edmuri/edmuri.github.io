import type { PokemonCardData } from "../types";
import ImageSlot from "./ImageSlot";
import styles from "./PokemonTeam.module.css";

interface PokemonTeamProps {
  team: PokemonCardData[];
  /** Called with the Pokémon whose icon was clicked. */
  onSelect: (pokemon: PokemonCardData) => void;
}

/**
 * PokemonTeam — the 3×2 grid of small icons.
 * Each icon is a real <button> so it works with keyboard and screen readers.
 * It doesn't open anything itself: it tells the page which one was picked,
 * and the page opens <PokemonDialog />.
 */
export default function PokemonTeam({ team, onSelect }: PokemonTeamProps) {
  return (
    <>
      <ul className={styles.grid}>
        {team.map((pokemon) => (
          <li key={pokemon.id}>
            <button
              type="button"
              className={styles.button}
              onClick={() => onSelect(pokemon)}
              // Tells assistive tech that this button opens a dialog.
              aria-haspopup="dialog"
              aria-label={`Open ${pokemon.name} card`}
            >
              <ImageSlot
                image={pokemon.icon}
                fallbackAlt={`${pokemon.name} icon`}
                label="Icon"
                ratio="1"
                className={styles.icon}
              />
              <span className={styles.name}>{pokemon.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.hint}>Tap one to open its card</p>
    </>
  );
}
