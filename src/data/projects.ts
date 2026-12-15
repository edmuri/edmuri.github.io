import type { Project, ProjectSubject } from "../types";

/**
 * data/projects.ts — the cards on the Projects page.
 */
export const projects: Project[] = [
  {
    id: "project-orbit",
    name: "Orbit",
    description: "Minecraft AFK Alerting System for in-game timed events",
    subject: "gaming",
    techStack: ["Java", "C", "ESP32"],
    githubUrl: "https://github.com/edmuri",
  },
  {
    id: "project-axolotl",
    name: "Axolotl",
    description: "eBPF Firewall on OpenWRT OS",
    subject: "security",
    techStack: ["C", "Rust", "Raspberry Pi 5", "eBPF"],
    githubUrl: "https://github.com/edmuri/Axolotl",
  },
  {
    id: "project-systrum",
    name: "Systrum",
    description: "Automated Spotify Playlist Maker",
    subject: "web",
    techStack: ["Python", "SQL", "Flask", "React"],
    githubUrl: "https://github.com/edmuri/Systrum",
    liveUrl: "",
  },
  {
    id: "project-xv6",
    name: "Oh-My-XV6",
    description: "Series of Quality of life updates on XV6 Kernel",
    subject: "systems",
    techStack: ["C"],
    githubUrl: "https://github.com/edmuri/Oh-My-XV6",
  },
  {
    id: "project-wgt",
    name: "We Get Together",
    description: "Tool for friends to find a common gathering place with real-time updates",
    subject: "web",
    techStack: ["TypeScript", "React", "Biome", "TailwindCSS"],
    githubUrl: "https://github.com/edmuri/We-Get-Together",
  },
  {
    id: "project-pillarboxd",
    name: "Pillarboxd",
    description: "Video Game Logging and Reviewing App using Twitch API",
    subject: "web",
    techStack: ["Ruby on Rails", "MySQL", "Docker"],
    githubUrl: "https://github.com/edmuri/Pillarboxd",
    liveUrl: "",
  },
];

/**
 * The filter buttons, in display order. "all" is handled by the page itself.
 * To add a subject: extend ProjectSubject in src/types/index.ts and add it here.
 */
export const projectSubjects: ProjectSubject[] = [
  "security",
  "gaming",
  "systems",
  "web",
];
