export const processSteps = [
  { title: "Listen", text: "I work directly with clients, so the goals are clear before any code is written." },
  { title: "Architect", text: "I shape a structure that can grow with the product and its users." },
  { title: "Build", text: "I lead the team and build with Next.js, React, TypeScript, NestJS, Java and .NET/C#." },
  { title: "Ship", text: "Deployment is part of the job. I take it from first commit to live." },
];

/** Text shown inside the illustration of each step. */
export const processVisuals = {
  chat: ["What problem are we solving?", "Who will use it?", "Clear. Let's plan it."],
  layers: ["Interface", "API", "Data"],
  code: ["const product = plan(goals);", "team.build(product, [", "  'Next.js', 'React',", "  'NestJS', '.NET',", "]);"],
  checks: ["Build", "Test", "Deploy", "Live"],
};

/** `title`/`text` are the caption; `panel` is what is drawn on the floating 3D card. */
export const highlights = [
  {
    title: "Software engineer & technical lead",
    text: "Leading projects, guiding development teams and working directly with clients.",
    panel: { heading: "Software engineer", sub: "& technical lead", note: "Leading projects · guiding teams", tags: ["Next.js", "React", "NestJS", "Java", ".NET"] },
  },
  {
    title: "Arangkada",
    text: "A rental management system for PUV operators and licensed drivers: vehicle posting, driver monitoring and payments.",
    panel: { heading: "Arangkada", sub: "Rental management system", note: "PUV operators and licensed drivers", tags: ["Java", "Spring Boot", "React", "MySQL"] },
  },
  {
    title: "DataMate",
    text: "A web app that cleans and organizes data, helping enterprises move from spreadsheets to databases.",
    panel: { heading: "DataMate", sub: "From spreadsheets to databases", note: "Clean, organize, migrate data", tags: ["Java", "Spring Boot", "React", "PostgreSQL"] },
  },
  {
    title: "JavaScript Cebu",
    text: "Community member and volunteer at tech events.",
    panel: { heading: "JavaScript Cebu", sub: "Community member & volunteer", note: "Tech events and meetups", tags: ["Community", "Events"] },
  },
  {
    title: "Next.js · React · NestJS · Java · .NET",
    text: "Scalable full-stack applications, from architecture to deployment.",
    panel: { heading: "Full-stack", sub: "Architecture to deployment", note: "Next.js · React · NestJS · Java · .NET/C#", tags: ["TypeScript", "Docker", "Azure DevOps"] },
  },
  {
    title: "Off duty",
    text: "Badminton, photography and exploring. Build. Have fun. Repeat.",
    panel: { heading: "Off duty", sub: "Badminton · photography", note: "Exploring. Build. Have fun. Repeat.", tags: ["Badminton", "Photos", "Travel"] },
  },
];
