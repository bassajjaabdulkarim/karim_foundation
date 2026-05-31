import { PodcastEpisode, SoftwareTutorial, AidImpact } from "./types";

export const FOUNDATION_INFO = {
  name: "Bassajja Karim Foundation",
  founder: {
    name: "Bassajja Abdulkarim",
    title: "Founder & Mindset Catalyst",
    bio: "Mr. Bassajja Abdulkarim is a prominent Ugandan businessman, founder, and CEO of TSS Uganda (Tarpaulin Distribution Company), a leading tarpaulin distribution company in Uganda. Driven by a deep commitment to uplift and empower his community, he started the Karim Foundation to bridge the digital divide while addressing basic human needs. His vision is simple yet profound: equipping the next generation with digital survival skills to fuel breakthroughs.",
    motto: "Teaching the future survival skills through digital literacy. Inspired by Uganda, engineered for personal breakthroughs.",
    businessContext: "TSS Uganda (Tarpaulin Distribution Company)"
  },
  taglines: {
    heroTitle: "Mindset Catalysts",
    heroSubtitle: "A profound promise of personal breakthrough. Here, we don't just talk about change — we trigger it.",
    introText: "Welcome to Mindset Catalysts by Mr. Karim, a space brought to you by the Bassajja Karim Foundation. If you are ready to shift your mindset, lead the future, and truly believe you can, you are in the right place. Let's dive into today's conversation."
  }
};

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: "ep-1",
    title: "Ending Choice Paralysis: Reclaiming Your Initiative",
    episodeNumber: 1,
    duration: "24:18",
    publishDate: "May 25, 2026",
    description: "In our flagship episode, Mr. Karim unpacks why overthinking is the silent dream-killer of ambitious minds. Learn how to transform heavy thought patterns into light, decisive, entrepreneurial execution daily.",
    overthinkingCombatTip: "Commit to the 5-Second Start pattern. When you feel stuck on a choice, pick one path immediately and take a single pixel of action to break the stagnation.",
    keyTakeaways: [
      "Define your action space before your hesitation space.",
      "The antidote to fear is execution, not reassurance.",
      "How Mr. Karim transitioned raw business thoughts into real-world structures at TSS Uganda."
    ]
  },
  {
    id: "ep-2",
    title: "The Illusion of Being Stuck & Finding Ultimate Peace of Mind",
    episodeNumber: 2,
    duration: "28:45",
    publishDate: "May 18, 2026",
    description: "Are you genuinely stuck, or are you just refusing to tolerate the discomfort of the next evolutionary stage? Understand the biological loop of overthinking and discover a profound state of self-validation.",
    overthinkingCombatTip: "Stop looking for the entire ladder. Just make peace with the single step immediately ahead of you.",
    keyTakeaways: [
      "Overthinking is often a defense mechanism to avoid the vulnerability of real-world trials.",
      "Re-framing success not as a destination, but as your active human right.",
      "Calming the mind using quiet reflection and the clarity-first mental checklist."
    ]
  },
  {
    id: "ep-3",
    title: "Digital Survival Skills for the Tomorrow's Communities",
    episodeNumber: 3,
    duration: "31:10",
    publishDate: "May 11, 2026",
    description: "Digital literacy is no longer an optional feather in your cap; it is the fundamental survival skill of the 21st century. Explore why software literacy expands your physical and financial options.",
    overthinkingCombatTip: "Don't try to learn all programs at once. Pick one tool (like spreadsheet inventory or simple design) and build just one functional project this week.",
    keyTakeaways: [
      "Why Uganda's future depends heavily on digital agency and software mastery.",
      "Unpacking the connection between software literacy and direct self-reliance.",
      "Succeeding in the modern economy by leveraging free global resources from right where you are."
    ]
  },
  {
    id: "ep-4",
    title: "Active Resilience: Feeding Your Focus, Starving Your Fears",
    episodeNumber: 4,
    duration: "19:55",
    publishDate: "May 04, 2026",
    description: "Our thoughts act as mirrors. When we saturate our minds with what is lacking, we stagnate. Mr. Karim shares standard, actionable principles on how to redirect focus toward active creation and social service.",
    overthinkingCombatTip: "Write down your three most repetitive thoughts. If they do not generate action, label them as 'ambient noise' and focus on a tangible helper task for a neighbor.",
    keyTakeaways: [
      "Shifting your state by helping someone else—philanthropy as a mental catalyst.",
      "Recognizing the mental triggers that lead you back into a loop of worry.",
      "Mr. Karim's personal story of overcoming early limits in trade and transport solutions in Uganda."
    ]
  }
];

export const SOFTWARE_TUTORIALS: SoftwareTutorial[] = [
  {
    id: "tut-excel",
    title: "Excel Inventory & Distribution Mastery",
    software: "Microsoft Excel / Google Sheets",
    difficulty: "Beginner",
    durationMinutes: 45,
    description: "Step-by-step breakdown on how to construct a robust inventory ledger, calculate profit margins, and manage logistics. Perfect for young entrepreneurs looking to launch a trade or distribution shop like TSS Uganda.",
    skillsAcquired: ["Inventory ledger setup", "SUMIFS & VLOOKUP functions", "Automated margin alerts"],
    steps: [
      { title: "Grid Alignment & Columns", detail: "Set up columns for Item ID, Description, Batch Size, Unit Cost, Retail Price, and Quantity in Stock." },
      { title: "Dynamic Costing Formulas", detail: "Write `=C2*E2` for Total Stock Value, and use basic arithmetic to compute net markup margins automatically." },
      { title: "Conditional Formatting Signals", detail: "Enable soft-red alerts when current quantity drops below emergency threshold so you never miss a shipment limit." }
    ]
  },
  {
    id: "tut-canva",
    title: "Canva Design Essentials for Local Brands",
    software: "Canva",
    difficulty: "Beginner",
    durationMinutes: 30,
    description: "Learn visual design principles to build high-converting posters, digital banners, and product tags. Elevate your local agency presence without expensive tools.",
    skillsAcquired: ["Grid & typography hierarchy", "Brand palette coordination", "Exporting for print & social"],
    steps: [
      { title: "Setting Clear Focal Point", detail: "Start with a 1:1 or 9:16 layout. Place the primary message in high-contrast in the upper-third of your template." },
      { title: "Text Stacking Rules", detail: "Use maximum 2 sans-serif font families. Pair a bold grotesque title with a clean light body font for immediate readability." },
      { title: "Color Anchoring Elements", detail: "Incorporate exactly three core colors based on your brand mood: 60% dominant background, 30% structural neutral, 10% accent." }
    ]
  },
  {
    id: "tut-workspace",
    title: "Google Workspace & Professional Communication",
    software: "Google Workspace (Drive, Meet, Docs, Gmail)",
    difficulty: "Intermediate",
    durationMinutes: 40,
    description: "Transform your email address from a personal tag to an elite business asset. Step-by-step setup of custom alias structures, shared directories, and video templates.",
    skillsAcquired: ["Custom domain email mapping", "Professional folders management", "Remote video collaboration templates"],
    steps: [
      { title: "Gmail Professional Filter Patterns", detail: "Install custom labels and automatic stars for client communications so you prioritize responses within 2 hours." },
      { title: "Shared Drive Folder Schemas", detail: "Establish clean folder access rights ('Viewer' vs 'Editor') to securely exchange document assets with global partners." },
      { title: "Calendar Booking Triggers", detail: "Generate scheduling links so team partners can book slots seamlessly without continuous back-and-forth messages." }
    ]
  },
  {
    id: "tut-webdev",
    title: "HTML/CSS Startup Greeting Card Setup",
    software: "Visual Studio Code (HTML/CSS)",
    difficulty: "Intermediate",
    durationMinutes: 55,
    description: "Take command of the web's building blocks. Write clean markup, align layouts with flexible CSS boxes, and publish your landing page online using free hosting platforms.",
    skillsAcquired: ["Semantic HTML5 structures", "Flexbox modern spacing grids", "Responsive layout media queries"],
    steps: [
      { title: "Root Markup Blueprint", detail: "Build an index.html container with a header, profile section, action button, and structured lists tags." },
      { title: "Styling the Box Canvas", detail: "Adjust margins, set line-heights, configure rounded buttons, and assign smooth transitions for cursor hover highlights on cards." },
      { title: "One-Click Static Deployment", detail: "Push your responsive codebase to GitHub Pages or Netlify for high-speed global availability in seconds." }
    ]
  }
];

export const AID_PROGRAMS: AidImpact[] = [
  {
    type: "food",
    itemTitle: "Basic Food Security Aid",
    iconName: "Apple",
    metricLabel: "Families Fed with Fresh Rice, Posho, & Beans",
    metricValue: "180+ Families",
    progressPercent: 78,
    currentFunding: 1560,
    targetFunding: 2000,
    recentDonationsCount: 34,
    description: "Providing physical empowerment to families undergoing sudden distress or seasonal food insecurity. Sustaining physical health is the baseline for mental growth and focus breakthrough."
  },
  {
    type: "scholastic",
    itemTitle: "Primary Scholastic & Book Bundles",
    iconName: "BookOpen",
    metricLabel: "School Kits Distributed (Exercise Books, Pens, Backpacks)",
    metricValue: "420+ Children",
    progressPercent: 88,
    currentFunding: 1320,
    targetFunding: 1500,
    recentDonationsCount: 48,
    description: "Equipping young dreamers with basic school supplies so they can focus on their learning. Every book received represents an immediate opportunity to master reading and critical writing."
  },
  {
    type: "digital",
    itemTitle: "Community Digital Literacy Centers",
    iconName: "Laptop",
    metricLabel: "Equipped Laptops & Offline Tutorial Terminals",
    metricValue: "850+ Students Trained",
    progressPercent: 57,
    currentFunding: 3420,
    targetFunding: 6000,
    recentDonationsCount: 72,
    description: "Constructing offline and online learning centers right inside municipal hubs in Uganda. Students learn spreadsheet computation, vector illustration, and modern coding survival skills."
  }
];
