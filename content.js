/*
 * Single source of truth for the site's text.
 *
 * Edit this file, then run:   node scripts/build.mjs
 * That regenerates the marked sections of classic.html and the plain-text
 * copy inside index.html. The terminal reads this file directly at runtime.
 * (Vercel also runs the build on every deploy, so a forgotten build still ships.)
 *
 * Plain text only: no HTML. It is escaped when rendered.
 */
window.CONTENT = {
  name: "Cooper Sizemore",
  role: "Software engineer",
  school: "Computer Science at NC State, class of 2027",

  links: {
    github: "https://github.com/coopersizemore",
    linkedin: "https://www.linkedin.com/in/cooper-sizemore/",
    resume: "resume.pdf",
    allRepos: "https://github.com/coopersizemore?tab=repositories",
  },

  about: {
    paragraphs: [
      "I'm a senior studying Computer Science, with a minor in Business, at NC State. My internships have mostly been on the backend: data pipelines, microservices, and the testing systems that keep them honest.",
      "Most recently at Fidelity, I built a framework that checks financial numbers stay consistent all the way from the backend services to the screen. Before that I shipped telemetry services at Chesapeake Technology.",
      "Outside of work I spend a lot of time building community. I revived NC State's ACM chapter, helped launch a hackathon, and TA Data Structures and Algorithms.",
    ],
    skills: [
      { label: "Languages", items: ["Python", "Java", "JavaScript", "SQL", "C", "HTML/CSS"] },
      { label: "Frameworks", items: ["React", "FastAPI", "Spring Boot", "Node.js", "PyTorch", "Cypress", "Cucumber"] },
      { label: "Infrastructure", items: ["PostgreSQL", "Docker", "Kubernetes", "Kafka", "Redis", "Ansible", "Linux"] },
    ],
    leadership: [
      {
        role: "President, then Vice President of ACM at NC State",
        text: "Rebuilt the chapter to 200+ members, grew funding from $2.5K to over $20K, ran 14 events in two semesters, and launched WolfHacks, a 24-hour hackathon with 200 attendees.",
      },
      {
        role: "Teaching assistant for Data Structures and Algorithms",
        text: "Supporting 158 students through algorithm analysis and implementation.",
      },
      {
        role: "Elsewhere on campus",
        text: "Organizer for HackNC State, CS Student Ambassador, and assistant lead of the App Dev Club's Flutter team.",
      },
    ],
  },

  // Newest first. `file` is the name shown in the terminal.
  experience: [
    {
      file: "fidelity.log",
      title: "Software Engineering Intern",
      org: "Fidelity Investments",
      when: "Summer 2026",
      where: "Durham, NC",
      bullets: [
        "Built an end-to-end integration testing framework that verifies financial calculations agree across backend services, APIs, and the rendered UI.",
        "The framework caught 7 data discrepancies that would have reached production.",
        "Designed a config-driven validation engine with the Strategy pattern, so adding a test is mostly configuration rather than new code.",
        "Cut the suite's runtime from over 30 minutes to 8 with caching and smarter execution.",
        "Used agentic AI workflows, including custom agent skills and context engineering, to speed up building and debugging.",
      ],
      stack: ["JavaScript", "Cypress", "Cucumber"],
    },
    {
      file: "chesapeake.log",
      title: "Software Engineering Intern",
      org: "Chesapeake Technology",
      when: "Summer 2025",
      where: "Remote",
      bullets: [
        "Shipped FastAPI microservices that turn device telemetry into customer reports, backed by PostgreSQL and deployed on Kubernetes.",
        "Reworked the Kafka message format and cut event volume by 75%, which lightened the load on the UI.",
        "Designed the Postgres schemas and query layer behind the reporting REST APIs.",
        "Raised test coverage from 22% to 66% with unit and integration tests against mocked database connections.",
      ],
      stack: ["Python", "FastAPI", "PostgreSQL", "Kafka", "Kubernetes"],
    },
    {
      file: "ncstate-research.log",
      title: "AI Undergraduate Researcher",
      org: "NC State",
      when: "Spring 2025",
      where: "Raleigh, NC",
      bullets: [
        "Benchmarked LLMs on redacting personal information from K-12 student essays.",
        "Compared prompting strategies and error patterns across models, and reported findings weekly.",
      ],
      stack: ["Python", "PyTorch", "Hugging Face"],
    },
  ],

  projects: [
    {
      file: "interview-arcade.md",
      name: "Interview Arcade",
      note: "Won 1st place overall at HackNC 2025",
      description:
        "Mock technical interviews with a retro arcade look. You talk through a problem and write code. Audio streams to the backend in chunks as you speak, Gemini scores both the code and the communication, and ElevenLabs reads the feedback back to you.",
      stack: ["React", "FastAPI", "Gemini API", "ElevenLabs"],
      url: "https://github.com/coopersizemore/InterviewArcade",
    },
    {
      file: "playls.md",
      name: "PlayLS",
      note: "In development",
      description:
        "A lazy Susan for Spotify playlists. Each song comes up for review a set number of days after it was added. You keep it, skip it, or cut it, and removals sync back to Spotify.",
      stack: ["React", "FastAPI", "SQLAlchemy", "Supabase", "Vercel", "GitHub Actions"],
      url: "https://github.com/coopersizemore/playls",
    },
    {
      file: "cafe-ordering.md",
      name: "Cafe Ordering System",
      note: "Software Engineering course, NC State",
      description:
        "A full-stack cafe platform with separate customer and staff roles, authentication, and live order tracking from placement to pickup.",
      stack: ["React", "Spring Boot", "Hibernate", "MySQL"],
      url: null,
    },
  ],

  contact: "Hiring, building something interesting, or want to swap notes? Email is the fastest way to reach me.",
};
