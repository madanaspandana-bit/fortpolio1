/**
 * ============================================================================
 * EDITABLE PORTFOLIO DATA
 * ============================================================================
 * Update this single file to customize your personal details, skills,
 * education, experience, projects, and contact/social links.
 *
 * Guidelines:
 * - Fields marked with `isPlaceholder: true` are clearly labeled templates
 *   for items not yet on your resume. Replace them with your real details
 *   whenever you are ready.
 * - Leave `href` empty ("") for social or project links you do not have yet;
 *   the UI automatically avoids rendering broken links.
 * ============================================================================
 */

export interface SocialLink {
  id: string;
  label: string;
  /** Leave empty ("") if not created yet to avoid broken links. */
  href: string;
  /** Display hint shown when href is empty. */
  placeholderNote?: string;
  isPlaceholder?: boolean;
}

export interface SkillItem {
  name: string;
  level: string;
  category: "technical" | "language" | "strength";
  note?: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  year: string;
  score: string;
  highlights?: string[];
}

export interface ExperienceEntry {
  title: string;
  organization: string;
  period: string;
  status: string;
  description: string;
  isPlaceholder?: boolean;
}

export type ProjectCategory = "SQL" | "Data Science";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: "Completed" | "In Progress" | "Placeholder";
  description: string;
  tags: string[];
  /** Leave empty ("") until you publish a live demo or repository. */
  liveUrl?: string;
  repoUrl?: string;
  isPlaceholder?: boolean;
}

export interface PortfolioData {
  site: {
    title: string;
    description: string;
    initials: string;
  };
  profile: {
    name: string;
    role: string;
    tagline: string;
    availability: string;
    location: string;
    phone: string;
    email: string;
    careerObjective: string;
  };
  skills: {
    technical: SkillItem[];
    languages: string[];
    strengths: string[];
  };
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projectsSection: {
    statusBanner: string;
    emptyTitle: string;
    emptyDescription: string;
    items: ProjectItem[];
  };
  socialLinks: SocialLink[];
}

export const portfolioData: PortfolioData = {
  site: {
    title: "Madana Spandana — Portfolio",
    description:
      "Personal portfolio of Madana Spandana, a B.Com (Computer) graduate from Hyderabad seeking entry-level opportunities in technology, SQL, and Data Science.",
    initials: "MS",
  },

  profile: {
    name: "Madana Spandana",
    role: "B.Com (Computer) Graduate · Aspiring Data & Technology Professional",
    tagline:
      "Building practical foundations in SQL and Data Science to contribute in entry-level technology and data-related roles.",
    availability: "Fresher · Open to Entry-Level Opportunities",
    location: "Hyderabad, India",
    phone: "9063293736",
    email: "madanaspandana@gmail.com",
    careerObjective:
      "Motivated B.Com (Computer) graduate seeking an entry-level opportunity to begin a career in technology and data-related roles. Currently developing skills in SQL and Data Science, with a strong willingness to learn, adapt, and contribute in a professional environment.",
  },

  skills: {
    technical: [
      {
        name: "SQL",
        level: "Developing",
        category: "technical",
        note: "Relational queries, filtering, sorting, and structured data fundamentals.",
      },
      {
        name: "Data Science",
        level: "Currently Learning",
        category: "technical",
        note: "Building core concepts in data analysis, problem solving, and practical workflows.",
      },
    ],
    languages: ["Telugu", "English"],
    strengths: ["Willingness to learn", "Adaptability", "Positive attitude"],
  },

  education: [
    {
      degree: "B.Com (Computer)",
      institution: "SBVR Degree College",
      year: "2026",
      score: "Percentage: 70%",
      highlights: [
        "Combined commerce fundamentals with computer applications.",
        "Focused on transitioning into entry-level technology and data roles.",
      ],
    },
  ],

  experience: [
    {
      title: "Fresher",
      organization: "Entry-Level Candidate",
      period: "Present",
      status: "Seeking First Role",
      description:
        "Seeking an opportunity to start a professional career where I can apply my B.Com (Computer) background, grow my SQL and Data Science skills, and contribute reliably to a team.",
    },
  ],

  projectsSection: {
    statusBanner:
      "No completed projects yet — currently focusing on building practical skills in SQL and Data Science. Below are clearly marked placeholder templates ready to be replaced with finished work.",
    emptyTitle: "No completed projects published yet",
    emptyDescription:
      "Currently focusing on building practical skills in SQL and Data Science. Completed projects, notebooks, and repositories will appear here as they are finished.",
    items: [
      {
        id: "placeholder-sql-project",
        title: "[Placeholder] SQL Practice & Query Analysis",
        category: "SQL",
        status: "Placeholder",
        description:
          "Placeholder template for an upcoming SQL project (for example: querying a sample business or sales dataset, writing joins and aggregations, and summarizing findings). Replace this description with your real project details in src/data/portfolio.ts.",
        tags: ["SQL", "Queries", "Data Fundamentals"],
        liveUrl: "",
        repoUrl: "",
        isPlaceholder: true,
      },
      {
        id: "placeholder-datascience-project",
        title: "[Placeholder] Data Science Learning Exploration",
        category: "Data Science",
        status: "Placeholder",
        description:
          "Placeholder template for an upcoming Data Science learning project (for example: data cleaning, exploratory data analysis, and visual insights on a public dataset). Update this entry once your first notebook or analysis is complete.",
        tags: ["Data Science", "Exploratory Analysis", "Learning Track"],
        liveUrl: "",
        repoUrl: "",
        isPlaceholder: true,
      },
    ],
  },

  socialLinks: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "",
      placeholderNote: "Add your LinkedIn URL in src/data/portfolio.ts",
      isPlaceholder: true,
    },
    {
      id: "github",
      label: "GitHub",
      href: "",
      placeholderNote: "Add your GitHub URL in src/data/portfolio.ts",
      isPlaceholder: true,
    },
  ],
};
