/**
 * All site content lives here. Edit this file only; every section, the SEO
 * tags, the Open Graph image and the AI assistant's system prompt are
 * generated from it.
 *
 * Rules the components follow:
 *  - A button whose URL field is "" is not rendered (no link ever points to "#").
 *  - A project whose `repoUrl` is "" is not rendered at all.
 *  - `keyFinding` and `liveUrl` are shown only when non-empty.
 */

export const site = {
  url: "https://ujjwalraj.in",
  title: "Ujjwal Raj | DevOps & Cloud Engineer",
  description:
    "Ujjwal Raj — entry-level DevOps & Cloud Engineer. CI/CD, Docker, AWS, GitHub Actions. MCA student researching resource waste in GitHub Actions workflows.",
  githubUser: "Ujjwalraj1808",
  /** Owner/repo of this portfolio, used by the GitHub section link and the README. Fill it in. */
  portfolioRepo: "Ujjwalraj1808/portfolio",
};

export const hero = {
  name: "Ujjwal Raj",
  title: "DevOps & Cloud Engineer",
  titleTags: ["CI/CD", "Docker", "AWS", "GitHub Actions"],
  tagline:
    "MCA student building and automating reliable CI/CD pipelines, and researching resource waste in GitHub Actions workflows.",
  badge: "Open to entry-level DevOps, Cloud, MLOps roles",
  resumeUrl: "https://drive.google.com/file/d/1ytOFP7uPAVB6d_mloljfhfwobm6vHAl6/view?usp=sharing",
  /** Lines the hero terminal types. `cmd` is typed, `out` lines appear after it. */
  terminal: [
    { cmd: "whoami", out: ["ujjwal — DevOps & Cloud Engineer, Noida, India"] },
    {
      cmd: "cat skills.txt",
      out: ["Linux · Git · GitHub Actions · Docker · AWS · Python · Bash"],
    },
    {
      cmd: "git log --oneline",
      // Real commits from github.com/Ujjwalraj1808 (workflowtrim, AI-Weather-Forecast-App)
      out: [
        "671a874 Repair v0.9 and PR study script",
        "912215a Harden CI: pin actions to SHAs, pip-audit, Trivy scan, Dependabot",
        "0f63aee Real rain model, one WeatherAPI call per search, caching and rate limit",
      ],
    },
  ],
};

export const about = {
  paragraphs: [
    "MCA student at Galgotias University (2025–2027) with hands-on experience in DevOps, cloud technologies, CI/CD automation, and AI/ML. Skilled in Linux, Git, GitHub Actions, Docker, AWS, and Python, with practical exposure to machine learning workflows through the Google AI-ML Virtual Internship. Based in Noida, India.",
  ],
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "DevOps & Cloud",
    items: [
      "Linux",
      "Git",
      "GitHub",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "Bash/Shell Scripting",
      "AWS",
      "Cloud Computing",
    ],
  },
  { group: "Programming", items: ["Python", "Java", "C", "C++", "SQL"] },
  {
    group: "AI/ML",
    items: [
      "Machine Learning",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "LLM Integration",
      "Prompt Engineering",
      "REST API Integration",
    ],
  },
  { group: "Tools", items: ["VS Code", "IntelliJ IDEA", "Microsoft Excel"] },
  { group: "Core CS", items: ["Data Structures & Algorithms", "OOP", "Problem Solving"] },
];

export const experience = [
  {
    role: "Google AI-ML Virtual Intern",
    org: "AICTE – EduSkills Virtual Internship Program",
    period: "June 2026 – August 2026",
    bullets: [
      "Built and trained neural networks using TensorFlow, including CNNs for image recognition and classification.",
      "Implemented object detection models using TensorFlow Lite and Model Maker.",
      "Integrated pretrained object detection models into mobile application workflows.",
      "Built a product image search feature using on-device object detection for static images and live camera feeds.",
      "Trained custom image classification models and integrated them into application workflows.",
    ],
  },
];

/* ---------- Projects ---------- */

export const workflowtrim = {
  name: "WorkflowTrim",
  subtitle: "MCA Research Project · 2026 – Present",
  status: "v1.1 (paper results from v1.0)",
  doi: "10.5281/zenodo.23417010",
  doiUrl: "https://doi.org/10.5281/zenodo.23417010",
  license: "MIT",
  repoUrl: "https://github.com/Ujjwalraj1808/workflowtrim",
  summary: "Automated detection and repair of resource-waste smells in GitHub Actions workflows.",
  /** Shown as a highlighted line on the card. Hidden when empty. */
  keyFinding: "99.8% of 817 repositories had at least one resource-waste smell.",
  bullets: [
    "Detects 8 smells (S1–S8): missing job timeout, no PR run cancellation, missing dependency cache, no path filtering, unguarded scheduled runs on forks, duplicate push/pull_request triggers, unnecessary full clone, over-long artifact retention.",
    "Auto-repairs 6 (S1, S2, S3, S5, S6, S8). S4 and S7 are detect-only.",
    "Deterministic round-trip YAML repair: comments and formatting preserved, minimal diff.",
    "Safety checks: repaired YAML parses, smell removed, jobs/steps unchanged, no new actionlint error. The study additionally checks idempotence and that no new smell is introduced.",
    "S1 timeout derived from run history: max(10, ceil(1.5 × P95 of successful jobs)), requires at least 20 jobs.",
    "S2 concurrency cancels only pull_request runs.",
    "S3 cache input chosen from the install command (npm ci → npm, pip -r file → pip, etc.); skipped when unsafe.",
    "Study: 817 repositories, 8,945 workflow files. 99.8% of repositories had at least one smell. Detector precision 0.80, recall 0.99. 18,830 repairs; 7,628 of 7,629 files passed all checks. Manual review: 100 of 120 repairs correct (83.3%). On the run history of 20 repositories, S1+S2 repairs would save 1.12% of job minutes.",
    "73 tests passing (pytest).",
  ],
  tags: ["Python", "GitHub Actions", "CI/CD", "YAML", "GitHub REST API", "actionlint", "pytest"],
  /** The first four smells, as shown in the card's table. */
  smellTable: [
    { id: "S1", smell: "Missing job timeout", repair: "add timeout-minutes from run history" },
    { id: "S2", smell: "No PR run cancellation", repair: "add concurrency, cancel pull_request runs only" },
    { id: "S3", smell: "Missing dependency cache", repair: "add cache: input matching the install command" },
    { id: "S4", smell: "No path filtering", repair: "detect-only" },
  ],
  /**
   * Before/after of the S1 + S2 repair. Generated by running
   * `workflowtrim.repair.repair(text, timeout=12, smells={"S1","S2"})` on the
   * `before` text, so the concurrency block is exactly what the tool writes.
   * Example timeout: P95 = 8 min → max(10, ceil(1.5 × 8)) = 12.
   */
  diff: {
    caption: "S1 + S2 repair (P95 = 8 min → timeout max(10, ceil(12)) = 12)",
    before: [
      "name: CI",
      "on:",
      "  pull_request:",
      "jobs:",
      "  test:",
      "    runs-on: ubuntu-latest",
      "    steps:",
      "      - uses: actions/checkout@v5",
      "      - run: npm ci && npm test",
    ],
    after: [
      "name: CI",
      "on:",
      "  pull_request:",
      "+concurrency:",
      "+  group: ${{ github.workflow }}-${{ github.event_name == 'pull_request' && github.ref || github.run_id }}",
      "+  cancel-in-progress: ${{ github.event_name == 'pull_request' }}",
      "jobs:",
      "  test:",
      "    runs-on: ubuntu-latest",
      "+    timeout-minutes: 12",
      "    steps:",
      "      - uses: actions/checkout@v5",
      "      - run: npm ci && npm test",
    ],
  },
};

export const weatherApp = {
  name: "AI Weather Forecast App",
  repoUrl: "https://github.com/Ujjwalraj1808/AI-Weather-Forecast-App",
  /** Shown as a "Live" button only when non-empty. */
  liveUrl: "",
  description:
    "Containerised FastAPI weather web app with an ML rain-prediction model (Scikit-learn random forest, Pandas) trained at image build time, live data from the WeatherAPI.com REST API, CI/CD with GitHub Actions that lints, tests, builds and scans a Docker image, pushes it to GHCR, and deploys to Render.",
  tags: ["Python", "FastAPI", "Scikit-learn", "Docker", "GitHub Actions", "GHCR", "Render"],
  /** Stages of .github/workflows/ci.yml in that repo, in order. */
  pipeline: ["push", "lint", "test", "docker build + Trivy", "GHCR", "Render"],
};

export const portfolioProject = {
  name: "Personal Portfolio Website",
  /** Fill in once the repo exists; the Repo button is hidden while empty. */
  repoUrl: "https://github.com/Ujjwalraj1808/portfolio",
  description:
    "This site. Astro site, containerized with Docker, deployed through a GitHub Actions pipeline with Lighthouse quality gates, and workflows written to pass my own WorkflowTrim checks with 0 findings.",
  tags: ["Astro", "Tailwind", "Docker", "GitHub Actions", "Cloudflare Pages"],
};

export const chatbotProject = {
  name: "AI Chatbot with LLM Integration",
  period: "January 2026",
  /** The card is not rendered while this is empty. */
  repoUrl: "",
  description:
    "Python chatbot integrating an LLM API with context-aware query handling, streaming responses, session context management, and a Docker-ready architecture.",
  tags: ["Python", "LLM API", "Docker"],
};

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Galgotias University, India",
    period: "2025 – 2027 (Expected)",
    note: "Electives: Big Data, Advanced Java",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Chitkara University, Chandigarh",
    period: "2024",
    note: "",
  },
];

/** `url` is optional: the certificate button is hidden while it is empty. */
export const certifications: { name: string; issuer: string; url: string }[] = [
  { name: "AWS Academy Machine Learning Foundations", issuer: "AWS Academy", url: "" },
  { name: "CompTIA Linux+: Securing Linux", issuer: "Skillsoft", url: "" },
  { name: "Oracle Database Foundations", issuer: "Oracle", url: "" },
  { name: "AI For All", issuer: "Intel & CBSE", url: "" },
];

export const contact = {
  email: "ujjwal.raj0203@gmail.com",
  linkedin: "https://www.linkedin.com/in/ujjwal-raj-2569a9228",
  github: "https://github.com/Ujjwalraj1808",
  location: "Noida, India",
};
