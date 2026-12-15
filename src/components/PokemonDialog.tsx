import { useEffect, useRef } from "react";

import type { PokemonCardData } from "../types";
import PokemonCard from "./PokemonCard";
import styles from "./PokemonDialog.module.css";

interface PokemonDialogProps {
  /** The Pokémon to show. `null` means the dialog is closed. */
  pokemon: PokemonCardData | null;
  /** Called whenever the dialog should close (X, Esc key, or backdrop click). */
  onClose: () => void;
}

/**
 * PokemonDialog — modal pop-up that shows one <PokemonCard />.
 *
 * Built on the browser's native <dialog> element. With showModal() the
 * browser gives us, for free:
 *   - the dimmed ::backdrop
 *   - Esc key to close
 *   - focus moved into the dialog and kept there while it's open
 *   - the page behind becomes inert (can't be clicked or tabbed)
 *
 * We just keep React state (`pokemon`) and the dialog's open state in sync.
 */
export default function PokemonDialog({ pokemon, onClose }: PokemonDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open or close the native dialog whenever `pokemon` changes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (pokemon && !dialog.open) {
      dialog.showModal();
    } else if (!pokemon && dialog.open) {
      dialog.close();
    }
  }, [pokemon]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={pokemon ? `${pokemon.name} card` : "Pokémon card"}
      // Fires when the browser closes the dialog itself (Esc key).
      onClose={onClose}
      // The dialog fills the screen, so a click directly on it (not on the
      // card inside) means the person clicked the dark backdrop area.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {/* Only render the card while open so the closed dialog stays empty. */}
      {pokemon && (
        <div className={styles.wrap}>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close card">
            ✕
          </button>
          <PokemonCard pokemon={pokemon} />
        </div>
      )}
    </dialog>
  );
}
