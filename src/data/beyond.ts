import type { BeyondContent, MediaItem, PokemonCardData, RankedItem } from "../types";

/**
 * data/beyond.ts — all content for the Beyond page.
 */

/* ------------------------------ Video games ------------------------------ */
const games: RankedItem[] = [
  { id: "game-1", title: "Minecraft", meta: "PC · 2013" },
  { id: "game-2", title: "Telltale The Walking Dead Season 4", meta: "Xbox · 2018" },
  { id: "game-3", title: "Banjo Tooie", meta: "Nintendo64 · 2001" }
];

/* ------------------------------- Music albums ---------------------------- */
const albums: MediaItem[] = [
  {
    id: "album-1",
    title: "Mayhem",
    subtitle: "Lady Gaga",
    image: { src: "/images/albums/mayhem.png", alt: "Mayhem cover" },
  },
  { id: "album-2", title: "thank u, next", subtitle: "Ariana Grande", image: { src: "/images/albums/tun.png", alt: "Thank u, Next cover" }, },
  { id: "album-3", title: "Scarlet", subtitle: "Doja Cat", image: { src: "/images/albums/scarlet.png", alt: "Scarlet cover" }, },
];

/* ------------------------------ Pokémon team ----------------------------- */
const pokemonTeam: PokemonCardData[] = [
  {
    id: "pokemon-1",
    name: "Primarina",
    type: "Water/Fairy",
    hp: "80",
    color: "#1F6AED",
    icon: { src: "/images/pokemon/primarina-icon.png", alt: "Primarina icon" },
    artwork: { src: "/images/pokemon/primarina-artwork.png", alt: "Primarina artwork" },
    species: "Soloist Pokémon",
    dexNumber: "0730",
    height: `5'11"`,
    weight: "97 lbs",
    moves: [
      { name: "Sparkling Aria", damage: "90" },
      { name: "Moonblast", damage: "95" },
    ],
    blurb: "My favorite starter",
    weakness: "Electric",
    resistance: "Dragon",
    retreat: 3, // number of ○ symbols
  },
  {
    id: "pokemon-2",
    name: "Ninetales",
    type: "Ice/Fairy",
    hp: "73",
    color: "#3DDBFF",
    icon: { src: "/images/pokemon/ninetales-icon.png", alt: "Ninetales icon" },
    artwork: { src: "/images/pokemon/ninetales-artwork.png", alt: "Ninetales artwork" },
    species: "Fox Pokémon",
    dexNumber: "0038",
    height: `3'07"`,
    weight: "43.9 lbs",
    moves: [
      { name: "Aurora Veil", damage: "-" },
      { name: "Blizzard", damage: "110" },
    ],
    blurb: "Aurora Viel Setter",
    weakness: "Steel",
    resistance: "Dragon",
    retreat: 2,
  },
  {
    id: "pokemon-3",
    name: "Salazzle",
    type: "Fire/Poison",
    hp: "68",
    color: "#D11111",
    icon: { src: "/images/pokemon/salazzle-icon.png", alt: "Salazzle icon" },
    artwork: { src: "/images/pokemon/salazzle-artwork.png", alt: "Salazzle artwork" },
    species: "Toxic Lizard Pokémon",
    dexNumber: "0758",
    height: `3'11"`,
    weight: "48.9 lbs",
    moves: [
      { name: "Flamethrower", damage: "90" },
      { name: "Sludge Wave", damage: "95" },
    ],
    blurb: "Fast, Heavy Hitter",
    weakness: "Ground",
    resistance: "Grass",
    retreat: 2,
  },
  {
    id: "pokemon-4",
    name: "Porygon-Z",
    type: "Normal",
    hp: "85",
    color: "#BDBDBD",
    icon: { src: "/images/pokemon/porygon-icon.png", alt: "Porygon-Z icon" },
    artwork: { src: "/images/pokemon/porygon-artwork.png", alt: "Porygon-Z artwork" },
    species: "Virtual Pokémon",
    dexNumber: "0474",
    height: `2'11"`,
    weight: "75 lbs",
    moves: [
      { name: "Thunderbolt", damage: "90" },
      { name: "Hyper Beam", damage: "150" },
    ],
    blurb: "Childhood Favorite",
    weakness: "Fighting",
    resistance: "Ghost",
    retreat: 2,
  },
  {
    id: "pokemon-5",
    name: "Hydrapple",
    type: "Grass/Dragon",
    hp: "106",
    color: "#35A628",
    icon: { src: "/images/pokemon/hydrapple-icon.png", alt: "Hydrapple icon" },
    artwork: { src: "/images/pokemon/hydrapple-artwork.png", alt: "Hydrapple artwork" },
    species: "Apple Hydra Pokémon",
    dexNumber: "1019",
    height: `5'11"`,
    weight: "205 lbs",
    moves: [
      { name: "Fickle Beam", damage: "80" },
      { name: "Energy Ball", damage: "90" },
    ],
    blurb: "5 Heads = Smarter",
    weakness: "Ice",
    resistance: "Water",
    retreat: 1,
  },
  {
    id: "pokemon-6",
    name: "Gholdengo",
    type: "Steel/Ghost",
    hp: "87",
    color:"#682282",
    icon: { src: "/images/pokemon/gholdengo-icon.png", alt: "Gholdengo icon" },
    artwork: { src: "/images/pokemon/gholdengo-artwork.png", alt: "Gholdengo artwork" },
    species: "Coin Entity Pokémon",
    dexNumber: "1000",
    height: `3'11"`,
    weight: "66.1 lbs",
    moves: [
      { name: "Make It Rain", damage: "120" },
      { name: "Shadow Ball", damage: "80" },
    ],
    blurb: "1000th Pokemon!!",
    weakness: "Fire",
    resistance: "Poison",
    retreat: 2,
  }
];

/* ------------------------------ General ----------------------------- */

export const beyond: BeyondContent = {
  about: {
    photo: {src:"/images/me.png", alt: "Photo of Eduardo Murillo" },
    paragraph:
      `Chicago-based builder who loves figuring out how things work from the ground up, 
      whether that’s a complex system or a really great album. You can usually find me listening to albums 
      front-to-back (never on shuffle), hanging out with my dog, or playing creative sandbox games like Minecraft.`,
  },
  playlist: {
    title: "My life as a playlist",
    blurb: "The soundtrack to late-night grind sessions, big pushes, and daily resets. Hit play from the top.",
    url: "https://open.spotify.com/playlist/1PVp4bNnhofjs6atQ4DWiZ?si=546d85b300df4d69",
  },
  games,
  albums,
  pokemonTeam,
};