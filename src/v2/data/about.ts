export const about = {
  lead: "I'm a software engineer and technical lead building scalable web applications with",
  leadStack: "Next.js, React, TypeScript, NestJS, Java, and .NET/C#",
  paragraphs: [
    "I lead projects, guide development teams, and work directly with clients — turning ideas into reliable, polished digital products from architecture to deployment.",
    "I'm also an active member of the JavaScript Cebu community and volunteer at tech events. When I'm not coding, you'll find me exploring new adventures, playing badminton, or capturing moments through photography.",
  ],
  photo: "/images/About Me Image.png",
  facts: [
    ["Role", "Software Engineer, Technical Lead, Chief Technology Officer"],
    ["Works with", "Clients, designers, development teams"],
    ["Core stack", "Next.js · React · TypeScript · NestJS · Java · .NET"],
    ["Community", "JavaScript Cebu, event volunteer, event speaker"],
    ["Education", "BS in Information Technology, Cum Laude, Cebu Institute of Technology – University"],
  ],
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Calendar months from the start month to this one, e.g. "1 yr 2 mos". */
export function duration(month: string, year: number): string {
  const now = new Date();
  const end = now.getFullYear() * 12 + now.getMonth();
  const total = Math.max(0, end - (year * 12 + MONTHS.indexOf(month)));
  const y = Math.floor(total / 12);
  const m = total % 12;
  return [y && `${y} ${y === 1 ? "yr" : "yrs"}`, m && `${m} ${m === 1 ? "mo" : "mos"}`].filter(Boolean).join(" ");
}

const since = (month: string, year: number) => {
  const d = duration(month, year);
  return `${month} ${year} - Present${d ? ` · ${d}` : ""}`;
};

export interface Company {
  company: string;
  duration?: string;
  logo?: string;
  /** `from`/`to` are "YYYY-MM"; no `to` means present. They place the timeline bars. */
  roles: { title: string; type?: string; period: string; from: string; to?: string; description: string[] }[];
}

export const experience: Company[] = [
  {
    company: "Nuvinno PH",
    duration: duration("Apr", 2026),
    logo: "/nuvinno-site-icon-150x150.png",
    roles: [
      {
        title: "CTO — PH Team",
        from: "2026-09",
        period: since("Sep", 2026),
        description: [
          "Lead projects and supervise developers as a core team member of the Nuvinno team.",
          "Work on NestJS and .NET projects, and write the technical documentation.",
          "Handle client-facing responsibilities.",
        ],
      },
      {
        title: "Full Stack Engineer",
        from: "2026-04",
        type: "Full-time",
        period: since("Apr", 2026),
        description: ["Maintain web applications built with .NET and C#.", "Work with Azure cloud services."],
      },
    ],
  },
  {
    company: "WebriQ",
    duration: "3 yrs 3 mos",
    logo: "/webriq-logo.webp",
    roles: [
      {
        title: "Technical Lead / Full Stack Developer",
        from: "2023-12",
        to: "2026-08",
        period: "Dec 2023 - Aug 2026 · 2 yrs 9 mos",
        description: [
          "Led the development of web applications from planning through deployment.",
          "Designed and built full-stack solutions using React, NestJS, TypeScript, and PostgreSQL.",
          "Developed B2B applications, eCommerce platforms, booking systems, and client-specific solutions.",
          "Architected backend APIs and integrated third-party services, including Ecwid and Medusa.",
          "Led project delivery by coordinating requirements, implementation, testing, and deployment.",
          "Mentored developers through code reviews, technical guidance, and knowledge sharing.",
          "Created technical documentation to improve team collaboration and maintainability.",
          "Integrated AI-powered features and leveraged AI tools to enhance development workflows and application capabilities.",
        ],
      },
      {
        title: "Frontend Developer",
        from: "2023-06",
        to: "2023-12",
        period: "Jun 2023 - Dec 2023 · 7 mos",
        description: [
          "Developed responsive websites using React, Next.js, TypeScript, and JavaScript.",
          "Translated Figma designs into pixel-perfect, responsive user interfaces.",
          "Integrated REST APIs to deliver dynamic frontend functionality.",
          "Optimized websites for SEO, accessibility, and performance.",
          "Collaborated with designers and backend developers to deliver client solutions.",
          "Maintained and enhanced existing websites through bug fixes and feature improvements.",
        ],
      },
    ],
  },
  {
    company: "Various Clients",
    roles: [
      {
        title: "Freelance",
        from: "2025-01",
        period: "Jan 2025 - Present",
        description: [
          "Develop web applications using React and Java tailored to client requirements.",
          "Provide IT consulting services across diverse technology projects.",
          "Build and maintain WordPress websites and custom web solutions.",
          "Support clients with data entry and digital content management tasks.",
        ],
      },
    ],
  },
];

const photos = (...names: string[]) => names.map((n) => `/images/about/${n}.jpg`);

export const activities = [
  {
    title: "Adventure & Sports",
    description: "I love staying active through various outdoor activities and sports",
    images: photos("funrun-1", "funrun2", "badminton1", "badminton2"),
  },
  {
    title: "Community Volunteering",
    description: "Actively participate in tech community events and volunteer work",
    images: photos("volunteer1", "volunteer2", "volunteer3", "speaker1", "speaker2"),
  },
  {
    title: "Travel & Photography",
    description: "Enjoy exploring new places and capturing moments through photography",
    images: photos("photo1", "photo2", "photo3", "photo4", "photo5", "photo6"),
  },
];
