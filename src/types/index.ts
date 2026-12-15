/**
 * types/index.ts — every data shape used by the site lives here.
 * The files in src/data/ are typed with these, so TypeScript will tell you
 * if you forget a field or mistype one.
 */

/** A link shown on the home page (GitHub, LinkedIn, email). */
export interface ContactLinkData {
  /** The short badge shown in the square box, e.g. "GH". */
  badge: string;
  /** The text shown next to the badge. */
  label: string;
  /** Where the link goes (https://..., mailto:...). */
  href: string;
}

/** One item in the site navigation. */
export interface NavItem {
  label: string;
  /** Route path, e.g. "/experience". */
  path: string;
}

/** Top-level facts about you. Used by the home page. */
export interface Profile {
  name: string;
  title: string;
  location: string;
  welcome: string;
  contacts: ContactLinkData[];
}

/** A job, teaching role, leadership role... anything on the Experience page. */
export interface ExperienceEntry {
  /** Unique key, used by React for list rendering. */
  id: string;
  /** Free text so you can write "2026 — Present". */
  dates: string;
  title: string;
  /** Company or organization. */
  organization: string;
  /** City, State. Optional (leadership roles may not have one). */
  location?: string;
  /** Tech stack tags shown on the collapsed row. */
  techStack: string[];
  /** 2-3 sentence overview shown when the row is expanded. */
  description: string;
  /** 2-3 key achievements shown as bullets when expanded. */
  achievements: string[];
}

/** The Experience page has two groups of entries. */
export interface ExperienceSection {
  heading: string;
  entries: ExperienceEntry[];
}

/** Project categories. Add a new one here and it shows up as a filter. */
export type ProjectSubject = "security" | "gaming" | "systems" | "web";

/** One card on the Projects page. */
export interface Project {
  id: string;
  name: string;
  /** Exactly one line: what it does. */
  description: string;
  subject: ProjectSubject;
  techStack: string[];
  githubUrl: string;
  /** Optional: some projects have no live demo. The button hides if absent. */
  liveUrl?: string;
}

/** One class listed inside an expanded degree. */
export interface Course {
  name: string;
  /** When you took it, e.g. "Fall 2024". */
  term: string;
  /** Programming languages used in the class. */
  languages: string[];
}

/** A degree on the Education page. */
export interface Degree {
  id: string;
  /** Graduation year, shown large on the left. */
  year: string;
  title: string;
  school: string;
  location: string;
  courses: Course[];
}

/** A certification card (display only, not clickable). */
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

/* ==========================================================================
   Beyond page types
   ========================================================================== */

/** An image that may not exist yet. With no `src`, a labelled placeholder shows. */
export interface ImageRef {
  /** Path or URL. Put files in /public and use e.g. "/images/me.jpg". */
  src?: string;
  /** Describes the image for screen readers. */
  alt: string;
}

/** The "About me" tile: your photo plus a short paragraph. */
export interface AboutInfo {
  photo: ImageRef;
  paragraph: string;
}

/** The "My life as a playlist" Spotify tile. */
export interface PlaylistInfo {
  title: string;
  blurb: string;
  /** Spotify share link for the playlist. */
  url: string;
}

/** One entry in a ranked text list (top video games). Array order = rank. */
export interface RankedItem {
  id: string;
  title: string;
  /** Small grey line, e.g. "PS5 · 2022". */
  meta: string;
}

/** One entry in an image strip (top albums, top movies). Array order = rank. */
export interface MediaItem {
  id: string;
  title: string;
  /** Artist (albums) or release year (movies). */
  subtitle: string;
  /** Cover / poster image. Optional until you add one. */
  image?: ImageRef;
}

/** One attack on a Pokémon card. */
export interface PokemonMove {
  name: string;
  damage: string;
}

/** Everything shown on one Pokémon card. */
export interface PokemonCardData {
  id: string;
  name: string;
  type: string;
  hp: string;
  /** Small square icon used in the team grid. */
  icon?: ImageRef;
  /** Large artwork shown on the opened card. */
  artwork?: ImageRef;
  species: string;
  /** Pokédex number as text, e.g. "025". */
  dexNumber: string;
  height: string;
  weight: string;
  moves: PokemonMove[];
  /** Why this Pokémon is on your team. */
  blurb: string;
  weakness: string;
  resistance: string;
  /** Number of ○ symbols in the retreat cost. */
  retreat: number;
  color?: string;
}

/** All content for the Beyond page, in one object. */
export interface BeyondContent {
  about: AboutInfo;
  playlist: PlaylistInfo;
  games: RankedItem[];
  albums: MediaItem[];
  pokemonTeam: PokemonCardData[];
}
