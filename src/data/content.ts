// Single source of truth for all portfolio content. Edit here, nothing else needed.

export const profile = {
  name: "Angga Sukma Wahyu Pratama Putra",
  shortName: "Angga",
  role: "Front-End Website Developer",
  tagline:
    "I design and build fast, elegant websites — from pixel-clean interfaces to payment-ready, full-stack products.",
  about:
    "Informatics Engineering graduate (2023) from Universitas Stikubank (UNISBANK), Semarang. I'm driven by learning new things in technology, enjoy designing, and take ownership of what I build — working well alone and in a team.",
  email: "woodleyy19@gmail.com",
  whatsapp: "6281327592780", // international format, no "+"
  location: "Semarang, Central Java, Indonesia",
};

export const stats = [
  { value: 12, suffix: "+", label: "Websites shipped" },
  { value: 2023, suffix: "", label: "B.Eng graduate" },
  { value: 1, suffix: "", label: "Full-stack with payments" },
];

export const education = [
  {
    period: "July 2018 — June 2023",
    title: "Informatics Engineering",
    school: "Universitas Stikubank (UNISBANK)",
    degree: "Bachelor of Engineering (S1)",
    place: "Semarang, Indonesia",
  },
];

export const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Motion",
  "UI / UX Design",
  "Responsive Design",
  "REST API",
  "Payment Gateway",
  "Vercel",
  "GitHub",
];

export const services = [
  {
    title: "Front-End Development",
    text: "Responsive, accessible interfaces in React and Next.js with careful motion and performance in mind.",
  },
  {
    title: "UI / UX Design",
    text: "Clean layouts, clear hierarchy and thoughtful interactions — designed before a line of code is written.",
  },
  {
    title: "Full-Stack & Integrations",
    text: "Node.js back ends, REST API integration and payment gateway setup, end to end.",
  },
];

export type Project = {
  name: string;
  url: string;
  description: string;
  tags: string[];
  fullstack?: boolean;
};

export const websites: Project[] = [
  { name: "Agile Agency", url: "https://agileagency.id/", description: "Company website for a digital agency.", tags: ["Company profile"] },
  { name: "Jalan Suksesmu", url: "https://jalansuksesmu.id/", description: "Informative web platform with a focus on clarity and conversion.", tags: ["Web platform"] },
  { name: "Tempat Kursus", url: "https://tempatkursus.id/", description: "Course discovery website.", tags: ["Directory"] },
  { name: "Rigo Aroma", url: "https://rigoaroma.id/", description: "Brand and product website.", tags: ["Brand site"] },
  { name: "Pro Tuning", url: "https://protuning.id/", description: "Automotive tuning business website.", tags: ["Business site"] },
  {
    name: "MAZ Global Travel",
    url: "https://mazglobaltravel.com/",
    description:
      "Built end to end: UI/UX design, front end, back end and a payment gateway integrated through its API.",
    tags: ["UI/UX", "Back end", "Payment gateway API"],
    fullstack: true,
  },
  { name: "Cari Properti Daerah", url: "https://caripropertidaerah.com/", description: "Property listing website.", tags: ["Listings"] },
  { name: "Shine Florist", url: "https://shineflorist.id/", description: "Florist storefront website.", tags: ["Storefront"] },
];

export const landings: Project[] = [
  { name: "Agile Agency — Service", url: "https://service.agileagency.id/", description: "Service landing page.", tags: ["Landing page"] },
  { name: "YouQ", url: "https://youq.agileagency.id/", description: "Product landing page.", tags: ["Landing page"] },
  { name: "Remap — Pro Tuning", url: "https://remap.protuning.id/", description: "Service landing page for ECU remap.", tags: ["Landing page"] },
  { name: "Taplink Komputer — Service", url: "https://service.taplinkkomputer.com/", description: "Computer service landing page.", tags: ["Landing page"] },
];
