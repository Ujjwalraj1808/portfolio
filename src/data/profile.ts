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
    "Ujjwal Raj — entry-level DevOps & Cloud Engineer. CI/CD, Docker, Kubernetes, Terraform, AWS, GitHub Actions. MCA student researcher studying resource waste in GitHub Actions workflows.",
  githubUser: "Ujjwalraj1808",
  /** Owner/repo of this portfolio, used by the GitHub section link and the README. Fill it in. */
  portfolioRepo: "Ujjwalraj1808/portfolio",
};

export const hero = {
  name: "Ujjwal Raj",
  title: "DevOps & Cloud Engineer",
  titleTags: ["CI/CD", "Docker", "Kubernetes", "Terraform", "AWS", "GitHub Actions"],
  tagline:
    "MCA student building reliable CI/CD pipelines, Kubernetes and Terraform deployments, and researching resource waste in GitHub Actions workflows.",
  badge: "Open to entry-level DevOps, Cloud, SRE and MLOps roles · Available to join immediately",
  resumeUrl: "https://drive.google.com/file/d/1JXC1Xak5xybDp45jMqIG9kAyLDdDR5Rz/view?usp=sharing",
  /** Lines the hero terminal types. `cmd` is typed, `out` lines appear after it. */
  terminal: [
    { cmd: "whoami", out: ["ujjwal — DevOps & Cloud Engineer, Noida, India"] },
    {
      cmd: "cat skills.txt",
      out: ["Linux · Git · GitHub Actions · Docker · Kubernetes · Argo CD · Terraform · AWS · Python"],
    },
    {
      cmd: "git log --oneline",
      // Real commits from github.com/Ujjwalraj1808 (AI-Weather-Forecast-App, workflowtrim)
      out: [
        "ed2f91d Add an Argo CD Application and a GitOps drill with rollback",
        "58f978a Store Terraform state in S3 and plan from CI with GitHub OIDC",
        "671a874 Repair v0.9 and PR study script",
      ],
    },
  ],
};

export const about = {
  paragraphs: [
    "MCA student at Galgotias University (2025–2027) and student researcher in CI/CD and DevOps. I build GitHub Actions pipelines (lint → test → Docker build → Trivy scan → GHCR → deploy), containerise services with multi-stage non-root Docker images, deploy them to Kubernetes with Helm and Argo CD, provision AWS with Terraform, and monitor services with Prometheus and Grafana. I wrote WorkflowTrim, an open-source tool archived on Zenodo that finds and fixes wasted compute in GitHub Actions workflows, and DevOps Copilot, a RAG assistant over DevOps documentation. I also completed the Google AI-ML Virtual Internship. Based in Noida, India.",
  ],
};

export const skills: { group: string; items: string[] }[] = [
  {
    // First group = core skills; the Skills section shows it larger.
    group: "Core",
    items: [
      "Linux",
      "Git",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "Kubernetes",
      "Helm",
      "Argo CD (GitOps)",
      "Terraform (IaC)",
      "AWS (EC2, VPC, IAM, S3)",
      "Python",
    ],
  },
  {
    group: "DevOps & Cloud",
    items: ["GitHub", "Docker Compose", "Cloudflare Pages/Workers", "GHCR", "Render", "Bash/Shell Scripting"],
  },
  {
    group: "Monitoring & Security",
    items: ["Prometheus", "Alertmanager", "Grafana", "k6 load testing", "Health checks", "Rate limiting", "Trivy", "pip-audit", "Dependabot", "actionlint"],
  },
  { group: "Programming", items: ["TypeScript/JavaScript", "Java", "C", "C++", "SQL", "YAML"] },
  {
    group: "AI/ML",
    items: [
      "Machine Learning",
      "Scikit-learn",
      "TensorFlow",
      "Pandas",
      "NumPy",
      "RAG (ChromaDB, BM25)",
      "Gemini API",
      "Groq",
      "Ollama",
    ],
  },
  {
    group: "Frameworks & Tools",
    items: ["FastAPI", "Streamlit", "Astro", "Tailwind CSS", "pytest", "ruff", "mypy", "uv", "GitHub REST API", "VS Code"],
  },
  { group: "Core CS", items: ["Data Structures & Algorithms", "OOP", "Problem Solving"] },
];

export const experience = [
  {
    role: "Student Researcher (CI/CD and DevOps)",
    org: "Galgotias University, Greater Noida",
    period: "Sep 2026 – Present",
    bullets: [
      "Research on resource waste in GitHub Actions CI/CD workflows, with co-authors at Galgotias University.",
      "Built WorkflowTrim, the open-source tool behind the study (releases archived on Zenodo, DOI 10.5281/zenodo.23417009).",
      "Designed a catalogue of 8 resource-waste smells and automatic repairs for 6, each kept only if it passes 6 automatic safety checks.",
      "Collected and analysed 817 open-source repositories (8,945 workflow files): 99.8% had at least one smell; precision 0.80 / recall 0.99 against two human annotators.",
      "Measured savings from real GitHub REST API job history: history-based timeouts + PR-run cancellation would have saved 1.12% of the job minutes of 20 repositories.",
    ],
  },
  {
    role: "Google AI-ML Virtual Internship (AICTE–EduSkills program)",
    org: "AICTE – EduSkills Virtual Internship Program (online)",
    period: "June 2026 – August 2026",
    bullets: [
      "Built and trained neural networks using TensorFlow, including CNNs for image recognition and classification.",
      "Implemented object detection models using TensorFlow Lite and Model Maker.",
    ],
  },
];

/** Pull requests merged into other people's projects. Add only merged ones. */
export const openSource = [
  {
    repo: "Trendyol/kafka-konsumer",
    number: 216,
    url: "https://github.com/Trendyol/kafka-konsumer/pull/216",
    summary: "Cancels the old integration-test run when a new commit is pushed to a pull request.",
    detail: "Approved and merged in December 2026. WorkflowTrim found and produced the change.",
  },
  {
    repo: "maboloshi/github-chinese",
    number: 884,
    url: "https://github.com/maboloshi/github-chinese/pull/884",
    summary: "Stopped the browser extension from being built twice for the same commit.",
    detail: "Merged in December 2026. WorkflowTrim found and produced the change.",
  },
  {
    repo: "OpenAPITools/openapi-generator",
    number: 26082,
    url: "https://github.com/OpenAPITools/openapi-generator/pull/26082",
    summary: "Stopped a Java Dubbo sample workflow from running twice per commit.",
    detail: "Merged in December 2026. WorkflowTrim found and produced the change.",
  },
];

/* ---------- Projects ---------- */

/**
 * A screenshot or architecture diagram. While `src` is "" nothing is rendered on the
 * live site (`npm run dev` shows a dashed box where it will go). To fill a slot, put the
 * image in public/media/ and set src (e.g. "/media/weather-architecture.png"), alt,
 * width and height.
 */
export interface Media {
  kind: "screenshot" | "architecture diagram";
  src: string;
  alt: string;
  /** Shown under the image. */
  caption?: string;
  width: number;
  height: number;
}
const slot = (kind: Media["kind"]): Media => ({ kind, src: "", alt: "", width: 1600, height: 900 });

export const workflowtrim = {
  name: "WorkflowTrim",
  slug: "workflowtrim",
  /** Short line and figures for the home page; the full text is on the case-study page. */
  short: "Finds and fixes wasted compute in GitHub Actions workflows.",
  /** The hero's headline result, then three supporting figures. */
  headline: { value: "99.8%", text: "of 817 repositories had at least one resource-waste smell." },
  /** Three figures under the hero headline. */
  heroMetrics: [
    { value: "6 of 8", label: "waste patterns it can fix automatically" },
    { value: "0.80 / 0.99", label: "precision / recall: 80% of its flags were real; it found 99% of real cases" },
    { value: "1.12%", label: "of job minutes: what the timeout and cancellation fixes would save on 20 repositories" },
  ],
  /** Three figures on the home page card. */
  cardMetrics: [
    { value: "817", label: "open-source repositories studied" },
    { value: "6 of 8", label: "waste patterns fixed automatically" },
    { value: "1.12%", label: "of job minutes would be saved on 20 repositories" },
  ],
  /** All figures for the case study, each with the version it belongs to. */
  metrics: [
    { value: "99.8%", label: "of 817 repositories had at least one pattern (study, v1.0)" },
    { value: "0.80 / 0.99", label: "precision / recall against two human reviewers (study, v1.0)" },
    { value: "1.12%", label: "of job minutes: saving from S1 + S2 fixes on 20 repositories (study, v1.0)" },
    { value: "83.3%", label: "100 of 120 sampled fixes judged correct (manual review of repair v0.8)" },
    { value: "18,002", label: "repairs on a 9,128-file snapshot (repair v0.12)" },
    { value: "364", label: "tests, 95% coverage (v1.4, public dev branch)" },
  ],
  media: [
    slot("architecture diagram"),
    { kind: "screenshot" as const, src: "/media/workflowtrim-demo.webp", alt: "WorkflowTrim web demo listing the findings for a public repository", caption: "Web demo run on the public repository fastify/fastify", width: 1440, height: 900 },
  ],
  subtitle: "Research project, Galgotias University · 2026 – Present",
  demo: { src: "/media/workflowtrim-analyze-demo.webp", alt: "Animation: typing fastify/fastify into the WorkflowTrim web demo, pressing Analyze and scrolling through the findings", caption: "12-second recording of the web demo, December 2026", width: 960, height: 600 },
  stack: ["Python", "GitHub Actions", "YAML", "actionlint", "Streamlit", "pytest"],
  demoNote: "The web demo at workflowtrim.streamlit.app is on free hosting and sleeps when idle. If you see a sleep screen, press its wake button and give it a moment.",
  status: "Latest release v1.2 (paper results from v1.0); current code: repair v0.12",
  doi: "10.5281/zenodo.23417009",
  doiUrl: "https://doi.org/10.5281/zenodo.23417009",
  license: "MIT",
  repoUrl: "https://github.com/Ujjwalraj1808/workflowtrim",
  summary: "Finds and fixes wasted compute in GitHub Actions workflows, and runs safety checks on every automatic fix.",
  /** Shown as a highlighted line on the card. Hidden when empty. */
  keyFinding: "99.8% of 817 repositories had at least one resource-waste smell, but the measured saving was small: 1.12% of job minutes on 20 repositories (S1 + S2 repairs).",
  bullets: [
    "Detects 8 smells (S1–S8): missing job timeout, no PR run cancellation, missing dependency cache, no path filtering, unguarded scheduled runs on forks, duplicate push/pull_request triggers, unnecessary full clone, over-long artifact retention.",
    "Auto-repairs 6 (S1, S2, S3, S5, S6, S8). S4 and S7 are detect-only.",
    "Deterministic round-trip YAML repair: comments and formatting preserved, minimal diff.",
    "6 automatic safety checks per repaired file: YAML parses, smell removed, jobs/steps unchanged, no new actionlint error, idempotent, no new smell. A repair that cannot be proven safe is skipped.",
    "S1 timeout derived from run history: max(10, ceil(1.5 × P95 of successful jobs)), requires at least 20 jobs.",
    "S2 concurrency cancels only pull_request runs.",
    "S3 cache input chosen from the install command (npm ci → npm, pip -r file → pip, etc.); skipped when unsafe.",
    "Study (paper results, v1.0): 817 repositories, 8,945 workflow files. 99.8% of repositories had at least one smell. Detector precision 0.80 (80% of what it flagged was real) and recall 0.99 (it found 99% of the real cases) against two human annotators. Manual review of 120 sampled repairs made by repair v0.8: 100 correct, 11 incorrect, 9 unsure. That 83.3% applies to repair v0.8 only. On the run history of 20 repositories, S1+S2 repairs would save 1.12% of job minutes.",
    "Latest code (repair v0.12): 18,002 repairs on a 9,128-file snapshot; all 7,609 fully repaired files pass every automatic check.",
    "207 tests passing on the released code (pytest); CLI with JSON output and diffs, and a Streamlit web UI with a live demo at workflowtrim.streamlit.app.",
    "In development (v1.4, public dev branch): Docker image, GitHub Action, pre-commit hook, SARIF output for GitHub code scanning, draft pull requests with checked fixes, security rules, and experimental GitLab CI and Jenkins support; 364 tests, 95% coverage, CI on Python 3.10–3.13 and Windows.",
  ],
  tags: ["Python", "GitHub Actions", "CI/CD", "YAML", "ruamel.yaml", "GitHub REST API", "actionlint", "Streamlit", "pytest"],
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
  slug: "ai-weather-forecast-app",
  short: "A weather app that estimates tomorrow's chance of rain, with automated testing, deployment and monitoring.",
  stack: ["FastAPI", "Scikit-learn", "Docker", "Kubernetes", "Terraform", "AWS", "Prometheus"],
  demoNote: "The live demo is on free hosting and sleeps when idle. The first load can take about a minute. If you see “Too Many Requests”, wait and reload.",
  metrics: [
    { value: "41 s", label: "to roll back a broken release by git revert (Argo CD drill on kind)" },
    { value: "138 s", label: "to a healthy app after terraform apply on AWS" },
    { value: "105", label: "offline tests" },
  ],
  media: [
    { kind: "screenshot" as const, src: "/media/weather-noida.webp", alt: "Weather app showing the forecast and rain estimate for Noida", caption: "The live app showing Noida", width: 1440, height: 900 },
    { kind: "screenshot" as const, src: "/media/weather-grafana-drill.webp", alt: "Grafana dashboard with the 5xx error ratio at 100% and the HighErrorRate alert firing", caption: "Grafana during a failure drill on Docker Compose: HighErrorRate firing", width: 1440, height: 680 },
  ],
  repoUrl: "https://github.com/Ujjwalraj1808/AI-Weather-Forecast-App",
  /** Shown as a "Live" button only when non-empty. */
  liveUrl: "https://ai-weather-forecast-app.onrender.com",
  demo: { src: "/media/weather-search-demo.webp", alt: "Animation: searching for Noida in the weather app, then scrolling through the forecast and the rain estimate", caption: "10-second recording of the live app, December 2026", width: 960, height: 600 },
  description:
    "FastAPI weather service with a scikit-learn rain model (2 years of hourly data for 12 cities, held-out ROC AUC 0.81) behind a quality gate, live data from WeatherAPI.com, TTL cache, per-IP rate limit, /health and Prometheus /metrics, and 105 offline tests. GitHub Actions lints, tests, builds a multi-stage non-root Docker image, scans it with Trivy, pushes it to GHCR and deploys to Render; a weekly workflow retrains the model.",
  /** Extra lines shown as a list under the description. */
  highlights: [
    "Kubernetes: Helm chart (readiness/liveness probes, resource limits, HPA, non-root read-only pod) installed on a kind cluster by a CI e2e job that must pass before the Render deploy.",
    "Terraform for AWS EC2 (VPC, port 80 only, no SSH, IAM + SSM for the API key, IMDSv2, encrypted disk). Applied on AWS: 13 resources in 36 s, app healthy 138 s after apply, then destroyed.",
    "Terraform state in S3 with locking; GitHub Actions runs terraform plan through OIDC with no stored AWS keys (read-only role).",
    "GitOps with Argo CD on kind: in a drill, a manual change was undone in 4 s and a broken release was rolled back by git revert in 41 s.",
    "Prometheus alerts with Alertmanager and a Grafana dashboard, tested in a failure drill. Under a k6 load test the HPA scaled from 1 to 3 pods and median latency fell from 2.91 s to 0.42 s (one run each on a laptop; the 1 s p95 target was not met).",
  ],
  tags: ["Python", "FastAPI", "Scikit-learn", "Docker", "Kubernetes", "Helm", "Argo CD", "Terraform", "AWS", "Prometheus", "Grafana", "k6", "GitHub Actions", "GHCR", "Render"],
  /** Stages of .github/workflows/ci.yml in that repo, in order. */
  pipeline: ["push", "lint", "test", "docker build + Trivy", "GHCR", "kind + Helm e2e", "Render"],
};

export const devopsCopilot = {
  name: "DevOps Copilot",
  slug: "devops-copilot",
  short: "Answers GitHub Actions and Docker questions from the official docs, and reviews CI workflows.",
  stack: ["FastAPI", "RAG", "Gemini", "ChromaDB", "Docker"],
  metrics: [
    { value: "497", label: "official doc pages, 2,221 chunks" },
    { value: "263", label: "tests, 87.9% coverage" },
    { value: "880 → 638 MB", label: "non-root Docker image" },
  ],
  media: [
    slot("architecture diagram"),
    { kind: "screenshot" as const, src: "/media/copilot-workflow-review.webp", alt: "DevOps Copilot reviewing a workflow and showing a repair diff", caption: "Workflow review with a repair diff, running locally", width: 1440, height: 900 },
  ],
  repoUrl: "https://github.com/Ujjwalraj1808/devops-copilot",
  description:
    "AI assistant over the official GitHub Actions and Docker documentation that answers with verified citations and also reviews your CI workflows.",
  highlights: [
    "Hybrid RAG (Gemini embeddings + BM25, Reciprocal Rank Fusion) over 2,221 chunks from 497 official doc pages; every [n] citation is checked and out-of-corpus questions are refused.",
    "Paste a workflow: actionlint + WorkflowTrim find the issues and it returns a repair diff with an explanation.",
    "Gemini → Groq → Ollama failover that switches only before the first token: answer time while Gemini was failing fell from 176 s to 33–78 s, and to 4 s once the failed provider is on cool-down.",
    "CI: ruff, mypy, actionlint → pytest (263 tests, 87.9% coverage) → pip-audit → Docker build + smoke test → Trivy; non-root image 880 → 638 MB with 0 fixable HIGH/CRITICAL CVEs.",
  ],
  tags: ["Python", "FastAPI", "RAG", "Gemini", "Groq", "Ollama", "ChromaDB", "Docker", "GitHub Actions", "Trivy"],
};

export const portfolioProject = {
  name: "Personal Portfolio Website",
  slug: "portfolio",
  short: "This website, with an AI assistant that answers questions about my work.",
  stack: ["Astro", "Tailwind", "Cloudflare Pages", "GitHub Actions"],
  metrics: [
    { value: "4", label: "GitHub Actions workflows" },
    { value: "0", label: "findings from my own WorkflowTrim checks" },
  ],
  media: [{ kind: "screenshot" as const, src: "/media/portfolio-home.webp", alt: "Home page of this portfolio site", caption: "The home page of this site", width: 1440, height: 900 }],
  /** Fill in once the repo exists; the Repo button is hidden while empty. */
  repoUrl: "https://github.com/Ujjwalraj1808/portfolio",
  description:
    "This site. Astro + Tailwind on Cloudflare Pages with 4 GitHub Actions workflows (PR checks, deploy, daily rebuild, WorkflowTrim check), with lint, tests and link checks before every deploy and Lighthouse CI on pull requests; a serverless Gemini assistant on Pages Functions with Workers KV rate limiting; its workflows pass my own WorkflowTrim checks with 0 findings.",
  tags: ["Astro", "Tailwind", "Cloudflare Pages", "Workers KV", "Gemini API", "GitHub Actions", "Docker"],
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
    school: "Chitkara University, Rajpura",
    period: "2021 – 2024",
    note: "CGPA 8.4",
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
  linkedin: "https://www.linkedin.com/in/ujjwalraj18",
  github: "https://github.com/Ujjwalraj1808",
  location: "Noida, India",
};
