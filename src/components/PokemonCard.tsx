import type { CSSProperties } from "react";

import type { PokemonCardData } from "../types";
import { readableTextColor } from "../utils/readableTextColor";
import ImageSlot from "./ImageSlot";
import styles from "./PokemonCard.module.css";

interface PokemonCardProps {
  pokemon: PokemonCardData;
}

/**
 * PokemonCard — the full trading-card layout.
 * Purely presentational: give it data, it draws a card. The pop-up behavior
 * lives in <PokemonDialog />.
 *
 * COLOR: if `pokemon.color` is set, it is passed to the CSS as two custom
 * properties (--card-color and --card-text). The CSS file falls back to the
 * default white card when they are not set.
 */
export default function PokemonCard({ pokemon }: PokemonCardProps) {
  // Only set the variables when a color was chosen.
  const colorVars = pokemon.color
    ? ({
        "--card-color": pokemon.color,
        "--card-text": readableTextColor(pokemon.color),
      } as CSSProperties)
    : undefined;

  return (
    <article className={styles.card} style={colorVars}>
      <div className={styles.inner}>
        {/* Name, type and HP */}
        <header className={styles.header}>
          <div>
            <p className={styles.stage}>Basic · {pokemon.type}</p>
            <h2 className={styles.name}>{pokemon.name}</h2>
          </div>
          <p className={styles.hp}>HP {pokemon.hp}</p>
        </header>

        {/* Big artwork frame */}
        <ImageSlot
          image={pokemon.artwork}
          fallbackAlt={`${pokemon.name} artwork`}
          label="Artwork"
          ratio="16 / 11"
          className={styles.art}
        />

        {/* Species / Pokédex number / height / weight strip */}
        <p className={styles.strip}>
          {pokemon.species} · No. {pokemon.dexNumber} · Ht {pokemon.height} · Wt {pokemon.weight}
        </p>

        {/* Attacks: an empty circle (energy cost) + name + damage */}
        <ul className={styles.moves}>
          {pokemon.moves.map((move, index) => (
            <li key={`${move.name}-${index}`} className={styles.move}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.moveName}>{move.name}</span>
              <span className={styles.damage}>{move.damage}</span>
            </li>
          ))}
        </ul>

        {/* Your personal note: why this Pokémon is on the team */}
        <p className={styles.blurb}>{pokemon.blurb}</p>

        <footer className={styles.footer}>
          <span>Weakness {pokemon.weakness}</span>
          <span>Resistance {pokemon.resistance}</span>
          <span>Retreat {"○".repeat(pokemon.retreat)}</span>
        </footer>
      </div>
    </article>
  );
}