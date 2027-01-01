/*
  Savan K. portfolio content
  ---------------------------
  Edit this file to update the visible portfolio. Keep contact and profile URLs
  empty until you have the real destinations. For local images, place files in
  assets/images/ and use a relative path such as "assets/images/profile.jpg".
*/
window.portfolioContent = {
  personal: {
    name: "Savan K.",
    designation: "UX/UI Designer & Product Thinker",
    location: "Ahmedabad, India",
    experience: "4.5+ years",
    availability: "Available for interesting opportunities",
    introduction: "Designing digital experiences that make sense.",
    bio: "Hey, I'm Savan K. A UX/UI Designer & Product Thinker turning complex problems into simple, meaningful digital experiences.",
    profileImage: "assets/images/profile.jpg",
    profileAlt: "Sample portrait image for the portfolio placeholder"
  },
  about: {
    heading: "A little about me.",
    paragraphs: [
      "I'm a UX/UI Designer who enjoys turning complex challenges into simple, meaningful experiences. I believe good design isn't just about how something looks, but how naturally it works for the people using it.",
      "I enjoy exploring new ideas, understanding user behaviour and building products that make everyday tasks easier. From SaaS platforms to mobile applications, I love working across different challenges and bringing clarity to complexity."
    ],
    statistics: [
      { value: "4.5+", label: "Years of experience" },
      { value: "25+", label: "Projects worked on" },
      { value: "8+", label: "Products explored" },
      { value: "5+", label: "Industries" }
    ]
  },
  capabilities: [
    ["UX Audit", "Product Strategy", "User Research", "UX Design"],
    ["Interaction Design", "Design Systems", "Prototyping", "Information Architecture"],
    ["AI-led Design", "Design Engineering", "Product Thinking", "Creative Problem Solving"]
  ],
  projects: [
    {
      id: "pexo", name: "PEXO", category: "Mobile", type: "Mobile Application",
      description: "Personal finance and expense management designed to make everyday money tracking feel clear and manageable.",
      tags: ["Mobile UX", "Fintech", "Product Design"], art: "pexo",
      overview: "A concept for a personal finance app that brings budgets, transactions and day-to-day money decisions into one calm, approachable space.",
      challenge: "People need a quick way to understand where their money goes without feeling overwhelmed by dense charts and numbers.",
      approach: "The sample direction puts the monthly snapshot first, groups spending into familiar categories and keeps key actions within easy reach.",
      outcome: "Placeholder concept only. No user research, launched product or verified business results are represented here."
    },
    {
      id: "eclectic", name: "Eclectic Logistics", category: "Web", type: "SaaS Platform",
      description: "A transportation management platform concept for coordinating fleet, driver and logistics operations.",
      tags: ["SaaS", "Logistics", "Dashboard Design"], art: "logistics",
      overview: "A sample operations dashboard that brings fleet activity and delivery status into a single working view.",
      challenge: "Dispatch teams often move between separate tools to understand fleet activity, active routes and exceptions.",
      approach: "The concept uses a clear daily overview, a simplified route map and a scannable list of active shipments.",
      outcome: "Placeholder concept only. No client engagement or verified operational improvement is claimed."
    },
    {
      id: "mb-builder", name: "MB Builder", category: "Web", type: "Web Application",
      description: "Construction project management software concept bringing projects, clients, expenses and contractors together.",
      tags: ["SaaS", "Construction", "Workflow Design"], art: "builder",
      overview: "A sample workspace for keeping a construction project’s schedule, cost and team activity visible in one place.",
      challenge: "Project updates can be scattered across spreadsheets, messages and disconnected task lists.",
      approach: "The interface groups key milestones, spending and next actions into a consistent project overview.",
      outcome: "Placeholder concept only. No verified usage, client results or financial outcomes are represented."
    },
    {
      id: "upvoit", name: "Upvoit", category: "Case Studies", type: "SaaS Platform",
      description: "Field service management software concept for scheduling, quoting, invoicing and team operations.",
      tags: ["SaaS", "CRM", "Product Strategy"], art: "upvoit",
      overview: "A sample service-business workspace designed to connect daily scheduling with customer and job details.",
      challenge: "Small field teams need to move between appointments, customer records and job administration throughout the day.",
      approach: "The concept prioritizes today’s schedule and keeps the selected job’s essential customer details close at hand.",
      outcome: "Placeholder concept only. No verified customer or business results are claimed."
    }
    {
      id: "upvoit", name: "Upvoit", category: "Case Studies", type: "SaaS Platform",
      description: "Field service management software concept for scheduling, quoting, invoicing and team operations.",
      tags: ["SaaS", "CRM", "Product Strategy"], art: "upvoit",
      overview: "A sample service-business workspace designed to connect daily scheduling with customer and job details.",
      challenge: "Small field teams need to move between appointments, customer records and job administration throughout the day.",
      approach: "The concept prioritizes today’s schedule and keeps the selected job’s essential customer details close at hand.",
      outcome: "Placeholder concept only. No verified customer or business results are claimed."
    }
  ],
  experiences: [
    { company: "Studio North", role: "Senior Product Designer", duration: "2024 – Present", description: "Leading product design initiatives, translating complex business requirements into intuitive digital experiences, and collaborating with cross-functional teams." },
    { company: "Pixelcraft Digital", role: "UI/UX Designer", duration: "2022 – 2024", description: "Worked across web applications, SaaS dashboards and mobile experiences, focusing on usability, interaction design and visual consistency." },
    { company: "Creative Labs", role: "Junior UI/UX Designer", duration: "2021 – 2022", description: "Developed interface design skills, created wireframes and prototypes, and contributed to user-centred design projects." }
  ],
  articles: [
    { title: "Infinite Scroll vs Pagination", description: "The classic debate between designers and developers. When to use each pattern, and how the choice shapes an experience.", category: "UX Design", time: "6 min read", art: "scroll", href: "" },
    { title: "How AI Tools Can Help You Become a Better Designer", description: "How AI can support a design workflow without replacing human empathy, intuition and creativity.", category: "AI & Design", time: "8 min read", art: "ai", href: "" },
    { title: "Design Systems vs Fast Shipping", description: "Finding a thoughtful balance between keeping a product consistent and getting useful work into people’s hands.", category: "Product Design", time: "5 min read", art: "systems", href: "" }
  ],
  contact: {
    email: "",
    phone: "",
    socials: [
      { label: "LinkedIn", href: "" },
      { label: "Medium", href: "" },
      { label: "Dribbble", href: "" },
      { label: "Behance", href: "" }
    ]
  }
};
