/**
 * Trainer profiles, shown on the homepage ("Your trainers") and as
 * "Led by" on the matching training programme pages.
 *
 * TODO before going live: replace every value in [square brackets].
 * Only list certifications, experience and achievements that are real.
 */
/**
 * Trainer profiles are hidden on the live site until the placeholders above
 * are replaced. They always show on the local dev server (`npm run dev`).
 * To publish them, either set this to true, or set the environment variable
 * PUBLIC_SHOW_TRAINERS=true for the Cloudflare Pages build.
 */
export const SHOW_TRAINERS_IN_PRODUCTION = false;

export const showTrainers =
  import.meta.env.DEV ||
  SHOW_TRAINERS_IN_PRODUCTION ||
  import.meta.env.PUBLIC_SHOW_TRAINERS === "true";

export interface Trainer {
  id: string;
  name: string;
  initials: string;
  role: string;
  focus: string;
  /** Certifications or notable credentials, e.g. "OSCP", "GIAC GCFA" */
  credentials: string[];
  /** e.g. "8+ years in embedded security assessments" */
  experience: string;
  bio: string;
  linkedin?: string;
  /** Slugs of training programmes this person leads (src/content/training) */
  courses: string[];
}

export const trainers: Trainer[] = [
  {
    id: "zaki",
    name: "Zaki Zakaria",
    initials: "ZZ",
    role: "Founder & Lead Trainer",
    focus: "Embedded & IoT Security",
    credentials: ["[Certification]", "[Certification]"],
    experience: "[X]+ years in embedded and hardware security",
    bio: "[Short bio: devices and firmware you have assessed, research or talks, and what you enjoy teaching.]",
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-profile"
    courses: ["embedded-systems-security"],
  },
  {
    id: "soc",
    name: "[Trainer name]",
    initials: "SO",
    role: "Trainer",
    focus: "SOC & Threat Detection",
    credentials: ["[Certification]", "[Certification]"],
    experience: "[X]+ years in security operations",
    bio: "[Short bio: SOC experience, detection engineering, incident response work.]",
    linkedin: "",
    courses: [],
  },
  {
    id: "trainer-3",
    name: "[Trainer name]",
    initials: "TR",
    role: "Trainer",
    focus: "[Specialisation]",
    credentials: ["[Certification]"],
    experience: "[X]+ years in [field]",
    bio: "[Short bio.]",
    linkedin: "",
    courses: [],
  },
];

export const trainersForCourse = (slug: string) => trainers.filter((t) => t.courses.includes(slug));
