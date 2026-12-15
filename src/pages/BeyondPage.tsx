import { useState } from "react";

import BentoTile from "../components/BentoTile";
import ImageSlot from "../components/ImageSlot";
import MediaStrip from "../components/MediaStrip";
import PageHeading from "../components/PageHeading";
import PokemonDialog from "../components/PokemonDialog";
import PokemonTeam from "../components/PokemonTeam";
import RankedList from "../components/RankedList";
import { beyond } from "../data/beyond";
import type { PokemonCardData } from "../types";
import styles from "./BeyondPage.module.css";

/** How many albums the small albums tile shows. */
const FEATURED_ALBUMS = 3;

/**
 * BeyondPage ("/beyond") — the "get to know me" page, laid out as a bento grid.
 *
 * Each BentoTile is one box. Its position on the grid comes from the class
 * names in BeyondPage.module.css (photo, about, albums, ...).
 *
 * The only state on this page is which Pokémon card is open:
 *   null  → no card shown
 *   {...} → <PokemonDialog /> shows that Pokémon's card
 */
export default function BeyondPage() {
  const [openPokemon, setOpenPokemon] = useState<PokemonCardData | null>(null);

  const { about, playlist, games, albums, pokemonTeam } = beyond;

  return (
    <>
      <PageHeading title="Beyond" label="Get to know me" />

      <div className={styles.bento}>
        {/* Photo: flush variant lets the image touch the tile border */}
        <BentoTile variant="flush" ariaLabel="Photo" className={styles.photo}>
          <ImageSlot image={about.photo} fallbackAlt="Your photo" label="Your photo" />
        </BentoTile>

        <BentoTile title="About me" className={styles.about}>
          <p className={styles.aboutText}>{about.paragraph}</p>
        </BentoTile>

        {/* Small tile: only the first FEATURED_ALBUMS albums, in one row.
            The full list stays in src/data/beyond.ts. */}
        <BentoTile title="Top albums" className={styles.albums}>
          <MediaStrip
            items={albums.slice(0, FEATURED_ALBUMS)}
            columns={FEATURED_ALBUMS}
            ratio="1"
            slotLabel="Cover"
            showSubtitle
          />
        </BentoTile>

        <BentoTile title="Top video games" className={styles.games}>
          <RankedList items={games} />
        </BentoTile>

        {/* The only white tile, so the Spotify link stands out.
            No visible title, so it gets an accessible name instead. */}
        <BentoTile variant="inverted" ariaLabel="Playlist" className={styles.playlist}>
          <h2 className={styles.playlistTitle}>{playlist.title}</h2>
          <p className={styles.playlistBlurb}>{playlist.blurb}</p>
          <a
            className={styles.playlistLink}
            href={playlist.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Spotify ↗
          </a>
        </BentoTile>

        <BentoTile title="My Pokémon team" className={styles.pokemon}>
          <PokemonTeam team={pokemonTeam} onSelect={setOpenPokemon} />
        </BentoTile>
      </div>

      {/* Lives outside the grid: it is a full-screen overlay, not a tile. */}
      <PokemonDialog pokemon={openPokemon} onClose={() => setOpenPokemon(null)} />
    </>
  );
}