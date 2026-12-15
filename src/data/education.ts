import type { Certification, Course, Degree } from "../types";

/**
 * data/education.ts — degrees (expandable) and certifications (static cards).
 */

const UICCourses: Course[] = [
  { name: "Operating Systems", term: "Spring 2026", languages: ["C"] },
  { name: "Database Systems", term: "Fall 2025", languages: ["SQL"] },
  { name: "Language Design", term: "Fall 2025", languages: ["F#, Go"] },
  { name: "Cryptography", term: "Fall 2025", languages: ["Theory"] },
  { name: "Secure Web App Development", term: "Fall 2025", languages: ["TypeScript"] },
  { name: "Computer Design", term: "Spring 2025", languages: ["C++"] },
  { name: "Systems Programming", term: "Spring 2025", languages: ["C"] },
  { name: "Advanced Data Structures", term: "Spring 2025", languages: ["Python, JavaScript"] },
  { name: "Machine Organization", term: "Fall 2024", languages: ["x86 Assembly, C"] },
  { name: "Computer Algorithms", term: "Fall 2024", languages: ["Theory"] },
];
const MoraineCourses: Course[] = [
  { name: "Advanced Computer Science", term: "Fall 2023", languages: ["C++"] },
  { name: "Python Programming", term: "Fall 2023", languages: ["Python"] },
  { name: "Intro to Computer Science", term: "Summer 2023", languages: ["C++"] },
];

export const degrees: Degree[] = [
  {
    id: "uic-bs-cs",
    year: "2026",
    title: "B.S. Computer Science",
    school: "University of Illinois Chicago",
    location: "Chicago, Illinois",
    courses: UICCourses,
  },
  {
    id: "mvcc-aa-liberal-arts",
    year: "2024",
    title: "A.A Liberal Arts",
    school: "Moraine Valley Community College",
    location: "Palos Hills, Illinois",
    courses: MoraineCourses,
  },
];

export const certifications: Certification[] = [
  { id: "security-plus", name: "Comptia security+", issuer: "CompTIA", year: "2027" },
  { id: "sans-gisf", name: "GIAC Information Security Fundamentals", issuer: "SANS GIAC", year: "2026" },
];
