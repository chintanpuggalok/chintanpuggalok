// AI work writeups — each body ≤100 words.
// Sources: ai-writeup-draft.md (7) + ai-writeup-amazon-sanitized.md (4, approved by Chintan),
// merged with cutu's Slack review versions (best version per item; Amazon items use cutu's safer wording, thread 1798574800.787109).
// Amazon items: sanitized generalisations only — no internal codenames, names, or metrics.
export interface AiWorkItem {
  slug: string;
  title: string;
  category: "Amazon" | "Agents" | "Inference" | "Products" | "Practice";
  body: string;
  link?: { label: string; href: string };
  related: string[]; // slugs
}

export const aiWork: AiWorkItem[] = [
  {
    slug: "pricing-and-tax-backend-at-amazon",
    title: "Cross-border pricing and tax systems",
    category: "Amazon",
    body: "At Amazon, I work on backend systems that support pricing and tax calculations across international markets. I build event-driven services using Kotlin, Java, Python and AWS, with a focus on correctness, controlled rollouts, monitoring and operational ownership. Pricing is a particularly interesting engineering problem: reliability matters, but so does the ability to explain and validate a customer-facing calculation.",
    related: ["agents-for-pricing-operations", "uat-and-review-loop-agents"],
  },
  {
    slug: "agents-for-pricing-operations",
    title: "AI agents for pricing operations",
    category: "Amazon",
    body: "I build agents that help engineers investigate pricing questions, triage operational tickets and reduce repetitive configuration work. The agents turn scattered information into structured, actionable findings, with reusable workflows teammates can run. I focus on a practical boundary between automation and human judgment: agents assist with investigation and routine work, while changes affecting production behavior require human oversight.",
    related: ["pricing-and-tax-backend-at-amazon", "uat-and-review-loop-agents", "ai-native-engineering-practice"],
  },
  {
    slug: "uat-and-review-loop-agents",
    title: "Agent-assisted testing and code review",
    category: "Amazon",
    body: "I use agents to coordinate end-to-end acceptance testing, gather evidence and produce explicit pass, fail or blocked outcomes. I've also built multi-agent implementation and review workflows that iterate on feedback. Before relying on automated review, I evaluate it against examples of correct and deliberately flawed changes. Human approval remains part of production-affecting workflows.",
    related: ["agents-for-pricing-operations", "ai-native-engineering-practice", "agent-to-agent-handoffs"],
  },
  {
    slug: "ai-native-engineering-practice",
    title: "AI-native engineering practice",
    category: "Amazon",
    body: "I treat agent context as part of engineering infrastructure. I create reusable guidance and workflows that help coding agents understand how projects are built, tested and released, drawing on lessons from earlier engineering work. I also help colleagues share practical GenAI tools and workflows. The goal is not simply faster code generation, but repeatable engineering practices that remain understandable and verifiable.",
    related: ["uat-and-review-loop-agents", "software-factory", "personal-agent-spaces"],
  },
  {
    slug: "agent-to-agent-handoffs",
    title: "Agent-to-agent handoffs",
    category: "Agents",
    body: "I built a local A2A agent gateway (HTTP/JSON, Agent Card, durable task state) and a Slack #agent-handoffs bridge so different AI agents can hand tasks to each other, verify results and report back in-thread, with correlation IDs and a self-reply guard. Human, mention and Muse-to-cutu legs were tested end to end. The sanitized connector and setup prompt are published in software-factory so others can replicate the setup.",
    link: { label: "software-factory on GitHub", href: "https://github.com/chintanpuggalok/software-factory" },
    related: ["software-factory", "auto-apply-job-agent", "personal-agent-spaces"],
  },
  {
    slug: "software-factory",
    title: "Software Factory",
    category: "Agents",
    body: "A human-directed software factory built from reusable agent skills: a coordinator with resumable stages and evidence-based PASS, REVISE or BLOCKED audit gates. Planning, static prototype generation and isolated browser acceptance checks are implemented, with multiple coding-agent adapters. The pattern is agents that show evidence before anything is called done; automatic routing and unattended release remain future work.",
    link: { label: "software-factory on GitHub", href: "https://github.com/chintanpuggalok/software-factory" },
    related: ["agent-to-agent-handoffs", "ai-native-engineering-practice"],
  },
  {
    slug: "auto-apply-job-agent",
    title: "Auto-apply job agent",
    category: "Agents",
    body: "An agent system that discovers senior backend roles directly on employer ATS pages, scores fit honestly, auto-applies at fit 75+ and informs me after, and puts weaker matches in a swipe deck for my approval. It includes adapters for Greenhouse, Lever, Ashby, Workday and more, a 137-portal registry including Singapore, knockout pre-checks, salary normalisation, and confirmation evidence for every submission.",
    link: { label: "job-application-muse on GitHub", href: "https://github.com/chintanpuggalok/job-application-muse" },
    related: ["personal-agent-spaces", "agent-to-agent-handoffs"],
  },
  {
    slug: "llm-inference-sprint",
    title: "LLM inference sprint (in progress)",
    category: "Inference",
    body: "I am running a 30-day learn, build, benchmark and post sprint to become an inference engineer, rather than a slower three-to-six-month path. The focus is serving, KV cache, batching and latency trade-offs, turned into measurable experiments and clear explanations. This is deliberately framed as in progress: proof of work, published as I go, not a finished credential.",
    link: { label: "learning-inference on GitHub", href: "https://github.com/chintanpuggalok/learning-inference" },
    related: ["tensortonic-solutions", "systems-vocabulary"],
  },
  {
    slug: "tensortonic-solutions",
    title: "TensorTonic solutions",
    category: "Inference",
    body: "A public collection of my solutions to TensorTonic ML and inference problems, used as deliberate practice alongside the inference sprint. Implementing model and systems primitives from scratch keeps the fundamentals honest and builds intuition for the performance trade-offs that show up in real LLM serving. Small, focused exercises rather than a product, but part of how I learn in public.",
    link: { label: "TensorTonic-Solutions on GitHub", href: "https://github.com/chintanpuggalok/TensorTonic-Solutions" },
    related: ["llm-inference-sprint", "systems-vocabulary"],
  },
  {
    slug: "systems-vocabulary",
    title: "Systems Vocabulary",
    category: "Practice",
    body: "A learning system that turns distributed systems, inference and visual design into daily nuggets: 98 concepts across three tracks, each with a one-screen card, an animated visualisation of the mechanism, a detailed writeup with trade-offs and interview angle, and a prompting phrase. Daily clips pair each nugget with a short reference video. Built to make hard vocabulary usable in design discussions, not just recognisable in interviews.",
    related: ["llm-inference-sprint", "personal-agent-spaces"],
  },
  {
    slug: "passport-photo-tool",
    title: "Passport photo tool",
    category: "Products",
    body: "A live, privacy-first browser tool for creating Indian passport photos: 35 × 45 mm cropping, white-background guidance, common rejection reasons, and an A4 print template. I closed the full SEO loop: structured data, sitemap, custom 404, Search Console submission and indexing. A small product, but a real one, deployed through Cloudflare Workers.",
    link: { label: "passport.chintanpuggalok.com", href: "https://passport.chintanpuggalok.com" },
    related: ["personal-agent-spaces", "systems-vocabulary"],
  },
  {
    slug: "personal-agent-spaces",
    title: "Personal agent spaces",
    category: "Practice",
    body: "I build small agent-powered spaces for my own workflows: Auto Apply, Job Applications and Job Search with savings comparisons, Visual Design, Food & Tastes from real order history, and Systems Vocabulary. Each is end-to-end tested on a cloned fixture before I call it done. The pattern I care about is agents that finish work, show evidence, and only ask me for the decisions that are actually mine.",
    related: ["auto-apply-job-agent", "systems-vocabulary", "agent-to-agent-handoffs"],
  },
  {
    slug: "agent-assisted-reel-editing",
    title: "Agent-assisted reel editing workflow",
    category: "Practice",
    body: "A reproducible video-editing pipeline run with AI agents over mixed photos and clips: asset selection from a large album, a timed storyboard, programmatic overlays, and FFmpeg normalisation, trimming and composition into a 39.5-second vertical reel with narration. The retrospective captured timing, asset-verification and audio-normalisation improvements. An executed workflow, not yet a published general-purpose editor.",
    related: ["personal-agent-spaces", "agent-to-agent-handoffs"],
  },
];
