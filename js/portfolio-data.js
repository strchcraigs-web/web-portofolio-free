/**
 * PORTFOLIO DATA CONFIGURATION
 * Edit this file to customize your personal details, case studies,
 * experience, and contact links without touching the HTML or app logic.
 */
window.PORTFOLIO_DATA = {
  profile: {
    brandMark: "ET.",
    name: "Eliaz Titto Anugrah",
    role: "Senior UI/UX & Product Designer",
    location: "Jakarta & Remote",
    availability: "Available for Q1/Q2 Projects",
    heroEyebrow: "Product Designer · Design Systems · Creative Prototyper",
    heroHeadline: [
      { text: "Designing", highlight: false },
      { text: "bold", highlight: "coral" },
      { text: "digital", highlight: false },
      { text: "products", highlight: "cobalt" },
      { text: "people love.", highlight: false }
    ],
    heroBio:
      "I bridge playful visual craft with measurable product outcomes—turning complex workflows into intuitive interfaces, scalable design systems, and tactile micro-interactions.",
    email: "hello@eliaztitto.design",
    resumeLabel: "Download CV",
    stats: [
      { value: "6+", label: "Years Experience" },
      { value: "34", label: "Shipped Products" },
      { value: "12M+", label: "Users Impacted" }
    ],
    socials: [
      { label: "Dribbble", url: "https://dribbble.com", handle: "@eliaztitto" },
      { label: "Behance", url: "https://behance.net", handle: "eliaztitto" },
      { label: "LinkedIn", url: "https://linkedin.com", handle: "in/eliaztitto" },
      { label: "Figma", url: "https://figma.com", handle: "@eliaztitto" }
    ]
  },

  marqueeItems: [
    "Product Strategy",
    "UI/UX Design",
    "Design Systems",
    "Interactive Prototyping",
    "User Research",
    "Micro-Interactions",
    "Mobile Apps",
    "Brand & Web"
  ],

  projects: [
    {
      id: "kinetix-pay",
      title: "Kinetix Pay — Gen-Z Banking & Smart Splits",
      category: "Mobile App",
      categories: ["Mobile App", "Product Design"],
      year: "2026",
      client: "Kinetix Fintech",
      role: "Lead Product Designer",
      duration: "14 Weeks",
      accent: "coral",
      mockupType: "fintech",
      summary:
        "Reimagined peer-to-peer expense splitting and automated savings vaults with playful gesture interactions and zero-jargon financial clarity.",
      metrics: [
        { value: "+42%", label: "Weekly Active Splitters" },
        { value: "4.9★", label: "App Store Rating" },
        { value: "-63%", label: "Onboarding Drop-off" }
      ],
      tags: ["iOS & Android", "Motion Spec", "User Testing"],
      caseStudy: {
        problem:
          "Young professionals found existing bill-splitting apps clunky and spreadsheet-like, leading to awkward money conversations and abandoned setups mid-onboarding.",
        process:
          "Conducted 18 contextual interviews and 4 rapid prototype sprints. Replaced manual line-item entry with receipt tap-to-claim chips and visual emoji vaults.",
        solution:
          "Shipped a vibrant card-first mobile interface with drag-to-split gestures, instant settlement nudges, and an adaptive accessibility-checked color system.",
        deliverables: [
          "End-to-end iOS & Android UI",
          "Interactive Rive & Figma Prototypes",
          "48-Component Mobile Token Library",
          "Usability Test Synthesis Report"
        ]
      }
    },
    {
      id: "prism-ds",
      title: "Prism UI — Multi-Brand Design System",
      category: "Design System",
      categories: ["Design System", "Product Design"],
      year: "2025",
      client: "NovaCloud Suite",
      role: "Staff Design Systems Lead",
      duration: "6 Months",
      accent: "cobalt",
      mockupType: "system",
      summary:
        "Unified 5 SaaS analytics products under one token-driven component architecture with automated Figma-to-CSS variable syncing.",
      metrics: [
        { value: "3.2x", label: "Faster Feature Handoff" },
        { value: "94%", label: "Adoption Across Teams" },
        { value: "AAA", label: "WCAG Contrast Coverage" }
      ],
      tags: ["Design Tokens", "Figma Variables", "Documentation"],
      caseStudy: {
        problem:
          "Five acquired B2B tools had diverging buttons, modals, and accessibility debt, slowing engineering velocity and confusing enterprise customers.",
        process:
          "Audited 120+ screens across teams, ran bi-weekly guild workshops, and structured semantic color, spacing, and elevation tokens supporting 3 brand themes.",
        solution:
          "Delivered 75+ accessible components with interactive spec docs, keyboard navigation patterns, and automated parity checks with front-end code.",
        deliverables: [
          "Multi-Theme Semantic Token Architecture",
          "Figma Component Library & Variants",
          "Interactive Governance Playbook",
          "WCAG 2.2 AA/AAA Audit Matrix"
        ]
      }
    },
    {
      id: "solstice-audio",
      title: "Solstice — Spatial Audio Studio Web App",
      category: "Product Design",
      categories: ["Product Design", "Brand & Web"],
      year: "2025",
      client: "Solstice Labs",
      role: "Principal UI/UX Designer",
      duration: "10 Weeks",
      accent: "lime",
      mockupType: "audio",
      summary:
        "Browser-based spatial sound mixer empowering indie podcasters and musicians to sculpt 3D soundscapes directly on a tactile canvas.",
      metrics: [
        { value: "+58%", label: "Trial-to-Paid Conversion" },
        { value: "2m 10s", label: "Time to First Mix" },
        { value: "180K", label: "Monthly Creators" }
      ],
      tags: ["Web App", "Canvas UI", "Creative Tools"],
      caseStudy: {
        problem:
          "Traditional DAWs intimidate non-engineers with dense knobs and hidden menus, causing new creators to churn before exporting their first track.",
        process:
          "Mapped mental models from physical studio mixers and stage lighting, iterating through 6 interactive canvas prototypes with 24 creators.",
        solution:
          "Designed a color-coded spatial stage where users drag sound orbs around a listener node, paired with simplified waveform timelines and live preset pills.",
        deliverables: [
          "Spatial Canvas Interaction Model",
          "Complete Web App UI & Dark Studio Theme",
          "Onboarding Interactive Tutorial",
          "Marketing Launch Microsite"
        ]
      }
    },
    {
      id: "terra-travel",
      title: "Terra — Slow Travel & Curated Stays",
      category: "Brand & Web",
      categories: ["Brand & Web", "Mobile App"],
      year: "2024",
      client: "Terra Collective",
      role: "Product & Brand Designer",
      duration: "12 Weeks",
      accent: "orchid",
      mockupType: "travel",
      summary:
        "Editorial booking experience celebrating eco-conscious architecture, local stories, and mood-based trip discovery instead of sterile filters.",
      metrics: [
        { value: "+36%", label: "Booking Completion" },
        { value: "4.4x", label: "Saved Wishlists" },
        { value: "Awwwards", label: "SOTD Nominee" }
      ],
      tags: ["Editorial Web", "Art Direction", "Booking Flow"],
      caseStudy: {
        problem:
          "Boutique travelers felt fatigued by transactional grid listings that stripped away the atmosphere and local narrative of unique architectural stays.",
        process:
          "Partnered with travel editors to restructure discovery around sensory moods ('Forest Canopy', 'Desert Brutalism', 'Coastal Calm') and map-first exploration.",
        solution:
          "Crafted an expressive editorial storefront combining magazine typography, tactile calendar selectors, and transparent carbon-offset checkout.",
        deliverables: [
          "Brand Identity & Art Direction",
          "Responsive Web & Booking Checkout",
          "Interactive Map & Mood Filter System",
          "Host Story CMS Templates"
        ]
      }
    }
  ],

  capabilities: [
    {
      number: "01",
      title: "Product Discovery & UX Strategy",
      accent: "coral",
      description:
        "Framing the right problem through user interviews, journey mapping, information architecture, and hypothesis-driven rapid prototyping.",
      tools: ["User Flows", "IA Mapping", "Usability Testing", "Product Audits"]
    },
    {
      number: "02",
      title: "Visual Craft & UI Design",
      accent: "cobalt",
      description:
        "Expressive typography, intentional color systems, and crisp layout hierarchy that make digital products feel memorable and effortless.",
      tools: ["Figma", "Art Direction", "Responsive Web", "Native Mobile"]
    },
    {
      number: "03",
      title: "Design Systems & Tokens",
      accent: "lime",
      description:
        "Scalable component libraries, semantic variables, and engineering-friendly documentation built for speed and accessibility.",
      tools: ["Figma Variables", "Design Tokens", "WCAG Accessibility", "Storybook Specs"]
    },
    {
      number: "04",
      title: "Interactive Prototyping & Motion",
      accent: "orchid",
      description:
        "Bringing interfaces to life with realistic state transitions, micro-interactions, and front-end friendly motion choreography.",
      tools: ["Interactive Prototypes", "Micro-Interactions", "HTML/CSS", "Rive & Lottie"]
    }
  ],

  experience: [
    {
      period: "2024 — Present",
      role: "Lead Product Designer",
      company: "Kinetix Studio",
      highlight: "Leading 0→1 consumer fintech and AI productivity experiences across web and mobile."
    },
    {
      period: "2022 — 2024",
      role: "Senior UI/UX & Systems Designer",
      company: "NovaCloud",
      highlight: "Architected the Prism multi-brand design system adopted by 40+ engineers and 9 designers."
    },
    {
      period: "2020 — 2022",
      role: "Product Designer",
      company: "Studio Kaleido",
      highlight: "Designed brand websites, SaaS dashboards, and interactive prototypes for global startups."
    }
  ],

  testimonials: [
    {
      quote:
        "Eliaz Titto Anugrah has that rare superpower where every pixel feels playful and intentional, yet every flow is grounded in user research and business metrics.",
      author: "Marcus Chen",
      title: "VP of Product, Kinetix Fintech",
      accent: "coral"
    },
    {
      quote:
        "Our engineering velocity doubled after Eliaz Titto Anugrah rolled out Prism UI. Specs were crystal clear, edge cases were covered, and developers loved using it.",
      author: "Elena Rostova",
      title: "Engineering Director, NovaCloud",
      accent: "cobalt"
    },
    {
      quote:
        "From early wireframes to launch polish, Eliaz Titto Anugrah elevated our brand voice into an interactive experience our customers constantly compliment.",
      author: "Darius Vance-Cole",
      title: "Co-Founder, Solstice Labs",
      accent: "lime"
    }
  ]
};
