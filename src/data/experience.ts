import type { ExperienceEntry, ExperienceSection } from "../types";

/**
 * data/experience.ts — everything shown on the Experience page.
 */

/**==========================================================*
 *                        PWC INFO                           *
 ============================================================*/
const PwCDescription =
  "WIP";
const PwCAchievements = [
  "WIP"
  // "[Achievement with a measurable result.]",
  // "[Achievement showing scope, ownership or leadership.]",
  // "[Achievement showing a tool, system or process you improved.]",
];

/**==========================================================*
 *                        CACI INFO                          *
 ============================================================*/
const CACIDescription =
  `Software Engineer at CACI's Cyber Division, working with low level kernel and telecommunications. 
   I worked on two teams which featured creating a kernel regression toolkit and a red team research project.
   On one project I worked with senior engineers to create project features based on network architecure and handle cross compatibility,
   and another project, I worked on a consistently rotating group of 6-8 members across the country.`;
const CACIAchievements = [
  "Developed Linux kernel rootkit evasion techniques in C for a red team research effort, validating evasion against eBPF-based hunters, custom blue-team telemetry, and memory forensics tools.",
  "Created custom symbol resolution, memory management, and encrypted communication features hiding module activities from rootkit hunters like Tracee.",
  "Built a test framework that validated kernel functionality across 15+ years of Linux releases (v2.6.x- v6.x).",
];

/**==========================================================*
 *                         TA INFO                           *
 ============================================================*/
const TADescription =
  `Machine Organization Undergraduate Teaching Assistant at UIC worked to support the professors 
  and graduate teaching assistants in maintaining high academic standards amongst students. As a 
  teaching assistant I held office hours, supported students in weekly lab activities, and made project
  videos.`;
const TAAchievements = [
  "Guided 200+ students through systematic debugging workflows—including stack trace analysis, breakpoint isolation, and edge-case testing—enabling them to independently resolve runtime and logic errors.",
  "Produced Bomb Lab and Attack Lab videos reinforcing program tracing and debugging; 3000+ views and reused subsequest semesters.",
];

/**==========================================================*
 *                         CTF INFO                          *
 ============================================================*/
const CTFAchievements = [
  "Led 16+ members on the Experience Team to create 100+ challenges for our annual CTF, serving 250+ competitors, increasing team output by 233%.",
  "Built 30+ challenges teaching web security (input sanitization, session management, secure credential storage), systems security (memory safety, protocol analysis), and AI security (LLM prompt injection).",
  "Oversaw main competition and 10 additional mini-CTFs and workshops.",
];

/**==========================================================*
 *                       WORK ENTRIES                        *
 ============================================================*/

const work: ExperienceEntry[] = [
  {
    id: "pwc-cyber-consultant",
    dates: "2027 — ",
    title: "Cybersecurity Consultant",
    organization: "PwC",
    location: "Chicago, Illinois",
    techStack: [],
    description: PwCDescription,
    achievements: PwCAchievements,
  },
  {
    id: "caci-software-engineer",
    dates: "2026 — 2026",
    title: "Software engineer",
    organization: "CACI International Inc",
    location: "Lisle, Illinois",
    techStack: ["C", "Python", "Bash", "Docker", "QEMU", "x86 Assembly"],
    description: CACIDescription,
    achievements: CACIAchievements,
  },
  {
    id: "uic-machine-org-ta",
    dates: "2025 — 2026",
    title: "Machine organization teaching assistant",
    organization: "University of Illinois Chicago",
    location: "Chicago, Illinois",
    techStack: ["x86 Assembly", "C"],
    description: TADescription,
    achievements: TAAchievements,
  },
];

/**==========================================================*
 *                    LEADERSHIP ENTRIES                     *
 ============================================================*/

const leadership: ExperienceEntry[] = [
  {
    id: "ctf-experience-lead",
    dates: "2024 — 2026",
    title: "Experience lead",
    organization: "Capture the Flame",
    techStack: ["Memory Forensics", "Systems Security", "Web Security", "Reverse Engineering", "Binary Exploitation", "OSINT", "Ghidra", "Steghide"],
    description:
      `Worked as the Experience Lead for UIC's student led Capture the Flag (CTF): Capture the Flame! I am a founding member
      of the competition and worked in the team since its 1st year. I worked on creating the CTF challenges, covering various 
      cybersecurity concepts and exploits including the OWASP10 and MITTRE ATT&CK. I ensured speedy delivery of challenges from
      team members, coordinated with other leads, and spearheaded many aspects of the competition and months leading up to it.`,
    achievements: CTFAchievements,
  },
];

/** The page renders these sections top to bottom. */
export const experienceSections: ExperienceSection[] = [
  { heading: "Work", entries: work },
  { heading: "Leadership", entries: leadership },
];
