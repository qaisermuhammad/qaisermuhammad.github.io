/* Qaiser's portfolio content. Layout and visual styling come from the template. */
window.SITE = {
  site: {
    title: "Qaiser Muhammad Abdur Rehman | Researcher in AI, Edge Computing & 6G",
    description:
      "Academic and software portfolio of Qaiser Muhammad Abdur Rehman, a software engineering researcher working on scalable edge computing, 6G, AI-driven orchestration, and independently developed software.",
    topbarNote: "Academic · Research · Software portfolio",
  },

  profile: {
    name: "Qaiser Muhammad Abdur Rehman",
    initials: "Q",
    eyebrow: "Software engineering · AI research",
    role: "Researcher in AI, Edge Computing & 6G",
    availability: "",
    bio: "I explore how AI can make edge computing more scalable, reliable, and efficient for future 6G networks.",
    location: "",
    email: "",
    phone: "",
    photo: "",
    updated: "",
    socials: [
      { label: "GitHub", url: "https://github.com/qaisermuhammad" },
      { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=KZeJAhYAAAAJ" },
      { label: "ORCID", url: "https://orcid.org/0009-0003-6685-8026" },
    ],
  },

  home: {
    statement: "Building intelligent systems for a *scalable* edge.",
    summary:
      "I’m Qaiser Muhammad Abdur Rehman, a software engineering researcher exploring how AI can make edge computing more scalable, reliable, and efficient for future 6G networks. My work sits at the intersection of edge computing, machine learning, and network-aware orchestration—with a focus on reproducible, simulation-driven research.",
    now: {
      label: "Current focus",
      title: "Scalability of edge computing in 6G",
      note: "Approach: AI · Simulation · Systems research.",
    },
    stats: [
      { value: "02", label: "Published journal papers" },
      { value: "04", label: "Research areas" },
      { value: "05", label: "Projects & software" },
      { value: "03", label: "Research principles" },
    ],
  },

  about: {
    statement: "Research grounded in *systems thinking.*",
    lede: "",
    paragraphs: [
      "I investigate how intelligent orchestration can help distributed edge systems respond to changing workloads, resource constraints, and network conditions.",
      "My research combines reinforcement learning, federated learning, graph neural networks, privacy-aware optimization, and trace-driven simulation. I aim to evaluate not only performance gains, but also their trade-offs in latency, energy use, communication overhead, reliability, and scalability.",
      "This website is a living record of my research, publications, and software. Details such as institutional affiliation, education history, and contact information can be added once finalized.",
    ],
    facts: {
      label: "At a glance",
      title: "Research profile",
      note: "",
      items: [
        { label: "Research lens", text: "Scalable and network-aware edge intelligence" },
        { label: "Methods", text: "RL, federated learning, GNNs, trace-driven simulation" },
        { label: "Research principle", text: "Reproducibility, honest evaluation, explicit limitations" },
      ],
      linkLabel: "Request CV",
      linkUrl: "#contact",
    },
    interests: "",
  },

  research: {
    statement: "Questions that *drive the work.*",
    lede: "From individual decisions to network-scale behavior.",
    items: [
      {
        title: "Scalability of edge computing in 6G",
        text: "Understanding how edge architectures and orchestration policies behave as nodes, services, workloads, and network complexity grow.",
        tags: ["6G systems", "Scalability", "Orchestration"],
      },
      {
        title: "Federated and privacy-aware learning",
        text: "Studying distributed learning and coordination under communication, privacy, and resource constraints.",
        tags: ["Federated learning", "Differential privacy"],
      },
      {
        title: "Graph-aware intelligent orchestration",
        text: "Using topology and semantic context to inform resource allocation, service placement, and edge decisions.",
        tags: ["GNNs", "Semantic context", "RL"],
      },
      {
        title: "Trace-driven simulation and evaluation",
        text: "Building reproducible experiments that test policies against changing workloads, failures, and realistic operational constraints.",
        tags: ["Simulation", "Workload traces", "Reliability"],
      },
    ],
  },

  publications: {
    statement: "Published research.",
    lede: "Two journal publications. Manuscripts under review are intentionally not listed.",
    note: "Only these two confirmed publications are listed. Other manuscripts are under review and are not presented as published work.",
    items: [
      {
        year: "2026",
        type: "JOURNAL ARTICLE · PUBLISHED · COMPUTER NETWORKS",
        title: "FedSemGNN: A scalable, semantic-aware federated RL framework for efficient 6G edge orchestration",
        text: "Introduces a simulation-based framework for semantic-aware federated reinforcement learning and intelligent orchestration in 6G edge systems.",
        links: [
          {
            label: "Read on ScienceDirect",
            url: "https://www.sciencedirect.com/science/article/abs/pii/S1389128626003270",
          },
          { label: "Code repository", url: "https://github.com/qaisermuhammad/fedsemgnn" },
        ],
      },
      {
        year: "2026",
        type: "JOURNAL ARTICLE · PUBLISHED",
        title: "On-policy planner priors for reinforcement-learning edge scheduling: A corrected benchmark and a negative result against bin-packing",
        text: "Reports a corrected benchmark and examines the limits of planner-prior reinforcement learning against a bin-packing baseline, including a negative comparative result.",
        links: [
          {
            label: "Read on ScienceDirect",
            url: "https://www.sciencedirect.com/science/article/abs/pii/S1389128626010078",
          },
          { label: "Code repository", url: "https://github.com/qaisermuhammad/twinedgerl" },
        ],
      },
    ],
  },

  projectSection: {
    statement: "From research ideas to *reproducible systems.*",
    lede: "Code, experiments, and research artifacts.",
    progressNote:
      "Additional simulators, trace-driven studies, and reproducibility materials can be listed here as they become public.",
  },

  projects: [
    {
      title: "FedSemGNN",
      category: "Research framework · 6G edge orchestration",
      theme: "ember",
      blurb:
        "A simulation-only research framework for semantic-aware federated reinforcement learning in 6G edge orchestration. The public repository is the starting point for code, reproducibility notes, and future releases.",
      tags: ["Semantic context", "Graph-based topology", "Hierarchical reinforcement learning"],
      caseNotes: [
        { label: "Representation", text: "Semantic context and graph-based topology representation." },
        { label: "Orchestration", text: "Hierarchical reinforcement learning for orchestration." },
        { label: "Evaluation", text: "Evaluation focused on performance and communication trade-offs." },
      ],
      links: [{ label: "View GitHub repository", url: "https://github.com/qaisermuhammad/fedsemgnn" }],
    },
    {
      title: "GN-THERM",
      category: "Software artifact · Zenodo",
      theme: "cobalt",
      blurb:
        "Code, trained models, derived inputs, and experimental results for graph-neural thermal prediction and cooling allocation in a simulated server cluster. The release includes reproducibility materials and both PyTorch and NumPy/SciPy implementations.",
      tags: ["Graph neural networks", "Thermal prediction", "Simulation"],
      caseNotes: [{ label: "DOI", text: "10.5281/zenodo.23537804" }],
      links: [{ label: "View software and research artifact", url: "https://zenodo.org/records/23537804" }],
    },
    {
      title: "Ijaz & Co Management System",
      category: "Self-developed software · Live demo",
      theme: "moss",
      blurb:
        "A self-developed retail and wholesale management project. The public demo presents the Ijaz & Co storefront, product search, and wholesale access information.",
      tags: ["Retail / wholesale", "Inventory management", "Web application"],
      caseNotes: [
        {
          label: "Scope",
          text: "Live demonstration; backend functionality is not independently audited here.",
        },
      ],
      links: [{ label: "Open live demo", url: "https://ims-qaiser.vercel.app/" }],
    },
    {
      title: "LedgerIQ / ACCA Hub",
      category: "Self-developed software · Admin portal",
      theme: "plum",
      blurb:
        "A self-developed educational platform project with an administration interface for managing learning content and platform activity.",
      tags: ["Educational platform", "Admin dashboard", "Web application"],
      caseNotes: [{ label: "Link", text: "Link opens the administration interface." }],
      links: [{ label: "Open admin portal", url: "https://accahub.vercel.app/admin" }],
    },
    {
      title: "Safi College of Medical Sciences",
      category: "Web development · Institutional website",
      theme: "sand",
      blurb:
        "Website design and development for Safi College of Medical Sciences, presenting institutional information, academic programs, facilities, admissions, and contact details.",
      tags: ["Web development", "Institutional website"],
      links: [{ label: "Visit institutional website", url: "https://scms.edu.pk/" }],
    },
  ],

  approach: {
    statement: "Good results need *good evidence.*",
    items: [
      {
        title: "Reproducibility",
        text: "Document experimental settings, baselines, seeds, and evaluation procedures.",
      },
      {
        title: "Fair comparisons",
        text: "Report trade-offs and weak results instead of selecting only favorable metrics.",
      },
      {
        title: "Honest scope",
        text: "Distinguish simulation findings from real-world deployment and testbed evidence.",
      },
    ],
  },

  skillGroups: [],

  contact: {
    headline: "Have a research question or a collaboration in mind?",
    text: "I welcome thoughtful conversations about edge computing, AI-driven systems, and reproducible research.",
    profilesNote:
      "Researcher profiles: ORCID 0009-0003-6685-8026 · Google Scholar profile.",
  },
};
