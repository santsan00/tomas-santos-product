/**
 * All copy for the site lives here so it can be edited in one place.
 * Lorem ipsum is placeholder text copied from the Figma Home frame.
 */

export const site = {
  name: "Tomás Santos",
  tagline: "ProductDesigner+++Engineering",
  timeZone: "Europe/Lisbon",
  intro:
    "Crafting meaningful experiences through design, technology, and a deep understanding of people.",
  linkedin: "https://www.linkedin.com/in/",
  resume: "#",
};

export const nav = [
  { label: "Gallery", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Resume", href: site.resume },
];

export const timeline = [
  { year: "2026", company: "Nagarro — Product Studio", role: "Senior Product Designer" },
  { year: "2024", company: "Freelance, Bright_Screen", role: "Design Engineer" },
  { year: "2023", company: "Nagarro, Digital Adventures", role: "Junior Product Designer" },
  { year: "2022", company: "Bliss Applications", role: "UX/UI Designer Intern" },
];

export const currentlyWorkingIn = [
  { title: "Project one", image: null },
  { title: "Project two", image: null },
  { title: "Project three", image: null },
];

export const highlights = {
  eyebrow: "Highlights",
  title:
    "Specialty skills: Building products for businesses and consumers, or scaling happy, empowered teams",
  shortcuts: [
    { title: "Workshops", subtitle: "", kind: "icon" as const },
    { title: "Workshops", subtitle: "Workshops", kind: "tile" as const },
    { title: "Knowledge Session", subtitle: "AI Sandbox, Product Huddle,", kind: "tile" as const },
  ],
};

export const about = {
  eyebrow: "So, About me…",
  title:
    "Specialty skills: Building products for businesses and consumers, or scaling happy, empowered teams",
  cta: "About Me",
};

const lorem1 =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales.";
const lorem2 =
  "Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget tempus orci facilisis id.";

export const currentRole = {
  dates: "2026 - Present",
  title: "Mid Product Designer in Hole19",
  body: [lorem1, lorem2, lorem1],
  images: 5,
};

export const previousRoles = [
  { dates: "2023 - 2026", company: "Nagarro Digital Ventures, Product Studio", role: "Junior Product Designer", body: lorem1 },
  { dates: "2025 - Present", company: "Freelance", role: "Digital and Brand Designer", body: lorem2 },
  { dates: "2023 - 2022", company: "Bliss Applications", role: "Product Design Internship", body: lorem2 },
];

export const contact = {
  title: "Get in Touch",
  cta: "Connect on LinkedIn",
};
