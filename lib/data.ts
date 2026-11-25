export const profile = {
  name: { first: "Sushan", last: "Poudel" },
  email: "sushan.poudel.242833@gmail.com",
  phone: "+977 9745343815",
  location: "Kathmandu, Nepal",
  linkedin: "https://www.linkedin.com/in/sushanpoudel",
  github: "https://github.com/sushan242833",
  roles: [
    "Frontend Developer",
    "React and Next.js Builder",
    "Figma to Code Translator",
    "Problem Solver",
  ],
  summary:
    "Frontend Developer with hands-on experience building and deploying responsive web applications using React and Next.js. I turn Figma designs into reusable components, integrate REST APIs, and manage state with TanStack Query and Zustand. BSc (Hons) Computing graduate with First Class Honours.",
};

export const marquee = [
  "React", "Next.js", "TypeScript", "TanStack Query", "Zustand",
  "Node.js", "PostgreSQL", "Tailwind CSS", "Figma", "REST APIs",
];

export const stats = [
  { value: 350000, suffix: "+", label: "registered users on the Global Diary platform I built features for" },
  { value: 2, suffix: "", label: "live production websites" },
  { text: "First Class", label: "Honours, BSc (Hons) Computing" },
  { value: 4, suffix: " mo", label: "frontend internship, Oct 2025 to Jan 2026" },
];

export const experience = {
  title: "Frontend Developer Intern, Global Diary",
  period: "Oct 2025 to Jan 2026",
  points: [
    "Built responsive, reusable React components in Next.js from Figma designs, consistent across desktop, tablet and mobile.",
    "Implemented server state with TanStack Query, using caching, background refetching and query invalidation to cut unnecessary API requests.",
    "Created reusable Zustand stores for centralised state sharing across features.",
    "Integrated REST APIs with clear loading, empty and error states.",
    "Converted static designs into semantic HTML5 and modular CSS, fixing cross browser and responsive layout issues.",
    "Worked with designers and backend developers in a Git workflow, raising pull requests and addressing review feedback.",
  ],
};

export type Project = {
  title: string;
  url: string;
  host: string;
  summary: string;
  points: string[];
  tags: string[];
  /** Optional screenshot, e.g. "/projects/ca-roshan.png" in public/. The skeleton shows when it is missing. */
  image?: string;
};

export const projects: Project[] = [
  {
    title: "CA Roshan",
    url: "https://caroshanpoudel.com.np",
    host: "caroshanpoudel.com.np",
    summary:
      "A live publication website for a Nepalese chartered accountant, delivering tax law, compliance and financial analysis to business owners, advisors and CA students.",
    points: [
      "Next.js with TypeScript: blog with category navigation, archives and featured publications.",
      "Authenticated admin dashboard to create, edit, publish and delete posts without a developer.",
      "TanStack Query cache invalidation so changes appear on the live site immediately.",
      "Subscriber email alerts with Resend and image uploads with Cloudinary.",
      "Vercel frontend, Render backend, PostgreSQL on Neon.",
    ],
    tags: ["Next.js", "TypeScript", "TanStack Query", "PostgreSQL", "Resend", "Cloudinary"],
  },
  {
    title: "Global Diary",
    url: "https://globaldiary.com",
    host: "globaldiary.com",
    summary:
      "Frontend features for Nepal's first homegrown AI powered social and business platform, launched with around 350,000 registered users.",
    points: [
      "Comments feature covering submission, listing and instant thread updates after each post.",
      "User settings page with validated controlled forms and clear success and error feedback.",
      "Admin business page to review and manage business listings across the platform.",
    ],
    tags: ["Next.js", "React", "Forms", "Admin tools"],
  },
];

export const skills = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript ES6+", "TypeScript", "React", "Next.js", "Tailwind CSS", "Bootstrap", "Responsive Design"] },
  { group: "State and Data", items: ["TanStack Query", "Zustand", "REST APIs", "React Hooks", "React Router"] },
  { group: "Backend and Database", items: ["Node.js", "Express.js", "PostgreSQL", "SQL"] },
  { group: "Tools and Services", items: ["Git", "GitHub", "VS Code", "Figma", "Postman", "Vercel", "Render", "Neon", "Cloudinary", "Resend"] },
  { group: "Professional", items: ["Problem Solving", "Communication", "Teamwork", "Time Management"], wide: true },
];

export const education = [
  { period: "2023 to 2026", title: "BSc (Hons) Computing, The British College", text: "First Class Honours. Kathmandu, Nepal.", big: true },
  { period: "Jun 2025 to Aug 2025", title: "MERN Stack Development (Certified)", text: "The British College. React, Node.js, Express.js, PostgreSQL, REST API development, authentication, CRUD operations and deployment." },
  { period: "2021 to 2023", title: "Higher Secondary, Uniglobe SS/College", text: "Class XI and XII. 3.30 GPA." },
  { period: "2021", title: "Secondary School (SEE), Shankari School", text: "3.90 GPA." },
];
