/*
 * Single source of truth for the site's text.
 *
 * Edit this file, then run:   node scripts/build.mjs
 * That regenerates the marked sections of classic.html and the plain-text
 * copy inside index.html. The terminal reads this file directly at runtime.
 * (Vercel also runs the build on every deploy, so a forgotten build still ships.)
 *
 * Plain text only: no HTML. It is escaped when rendered.
 * Projects: `url` is the source repo, optional `live` is a deployed site,
 * optional `demo` is a demo video.
 */
window.CONTENT = {
  name: "Cooper Sizemore",
  role: "Software engineer",
  school: "Computer Science and Business at NC State, class of 2027",

  links: {
    github: "https://github.com/coopersizemore",
    linkedin: "https://www.linkedin.com/in/cooper-sizemore/",
    resume: "resume.pdf",
    allRepos: "https://github.com/coopersizemore?tab=repositories",
  },

  about: {
    paragraphs: [
      "I'm a senior studying Computer Science, with a minor in Business, at NC State. I have experience building backend sytems, full-stack products, and testing frameworks.",
      "Most recently at Fidelity, I built a integration testing framework that checks financial numbers stay consistent all the way from the backend services to the screen. Before that I shipped telemetry microservices at Chesapeake Technology International.",
      "Outside of work I spend a lot of time building community. I revived NC State's ACM chapter, launched a yearly 24 hour hackathon at my university, and TA for Data Structures and Algorithms.",
    ],
    skills: [
      { label: "Languages", items: ["Python", "Java", "JavaScript", "SQL", "C", "HTML/CSS"] },
      { label: "Frameworks", items: ["React", "FastAPI", "Spring Boot", "Node.js", "PyTorch", "Cypress", "Cucumber"] },
      { label: "Infrastructure", items: ["PostgreSQL", "Docker", "Kubernetes", "Kafka", "Redis", "Ansible", "Linux"] },
    ],
    leadership: [
      {
        role: "President of ACM at NC State",
        text: "Rebuilt the chapter to 200+ members, ran 14 events in two semesters, and launched WolfHacks, a 24-hour hackathon with 100+ attendees its first year.",
      },
      {
        role: "Teaching assistant for Data Structures and Algorithms",
        text: "Supporting 150+ students through algorithm analysis and implementation.",
      },
      {
        role: "Elsewhere on campus",
        text: "CS Student Ambassador, Competitive Programming Team, Software Organizer for HackNC State, and assistant lead of the App Dev Club's Flutter team.",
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
      stack: ["JavaScript", "Cypress", "Cucumber", "Angular", "Spring Boot"],
    },
    {
      file: "chesapeake.log",
      title: "Software Engineering Intern",
      org: "Chesapeake Technology International",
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
        "Benchmarked local Hugging Face LLMs (Llama, BERT NER Models) on redacting personal information from K-12 student essays.",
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
      demo: "https://www.youtube.com/watch?v=iDLfkx3CNak",
    },
    {
      file: "playls.md",
      name: "PlayLS",
      note: "Have bloated playlists? This is for you",
      description:
        "A lazy Susan for Spotify playlists. Each song comes up for review a set number of days after it was added. You either keep it, skip it, or cut it, and your choice syncs to your Spotify playlist. Integrates Spotify listening history to tailor the reviewing and song recommendations.",
      stack: ["React", "FastAPI", "SQLAlchemy", "Supabase", "Vercel", "GitHub Actions"],
      url: "https://github.com/coopersizemore/playls",
      live: "https://playls.coopersizemore.dev",
    },
    {
      file: "mlops-pipeline.md",
      name: "MLOps CI/CD Pipeline",
      note: "NC State Graduate DevOps Course",
      description:
        "A team project that predicts which Reddit posts will land in the top 10% of engagement, and ships the model through a full CI/CD pipeline. Experiments train on university GPUs, each release has to match or beat the deployed model before it reaches staging, and production rolls out to Kubernetes with no downtime and rolls back on its own if any request fails.",
      stack: ["Python", "Docker", "Kubernetes (k3s)", "GitHub Actions", "Ansible"],
      url: "https://github.com/zachnorton14/reddit-post-predictor"
    },
    {
      file: "trippy.md",
      name: "Trippy (Road Trip Agent)",
      note: "HackNC 2026",
      description:
        "An AI trip planner that lives in iMessage. Each friend answers in their own DM, the group only votes where answers disagree, and Gemini drafts an itinerary for every possible outcome while the poll is open. Plans account for meals, breaks, and real drive times, and everyone gets a live dashboard with the map and schedule.",
      stack: ["TypeScript", "Node.js", "Gemini API", "OpenAI API", "TimescaleDB", "Drizzle"],
      url: "https://github.com/RameezMilk/road-trip-agent"
    },
    {
      file: "cafe-ordering.md",
      name: "WolfCafe Ordering System",
      note: "Software Engineering course, NC State",
      description:
        "A full-stack cafe platform with separate customer and staff roles, authentication, and live order tracking from placement to pickup. I built a layered REST backend with role-based access control and request logging, and redesigned the data model so menu items and recipes became a single product linked to its ingredients, a change that touched 40 files.",
      stack: ["React", "Spring Boot", "Hibernate", "MySQL"],
      url: null,
    },
  ],

  contact: "Email is the fastest way to reach me. Always happy to chat!",
};
