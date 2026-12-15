import type { NavItem, Profile } from "../types";

/**
 * data/profile.ts — name, tagline and contact links.
 *
 */
export const profile: Profile = {
  name: "Eduardo Murillo",
  title: "Software Engineer",
  location: "Chicago, Illinois",
  welcome: "Welcome to my portfolio, feel free to take a look around and contact me!",
  contacts: [
    {
      badge: "GH",
      label: "github.com/edmuri",
      href: "https://github.com/edmuri",
    },
    {
      badge: "in",
      label: "linkedin/eduardo-murillo1",
      href: "https://www.linkedin.com/in/eduardo-murillo1/",
      
    },
    {
      badge: "@",
      label: "eduardo.murillo.dev@gmail.com",
      href: "mailto:eduardo.murillo.dev@gmail.com",
    },
  ],
};

export const navItems: NavItem[] = [
  { label: "Experience", path: "/experience" },
  { label: "Projects", path: "/projects" },
  { label: "Education", path: "/education" },
  { label: "Beyond", path: "/beyond" },
];
