export interface MetricItem {
  value: string;
  label: string;
}

export interface StoryChapter {
  chapter: string;
  period: string;
  title: string;
  narrative: string;
  highlight?: string;
}

export interface ServiceItem {
  id: string;
  icon: "tv" | "users" | "sparkles";
  title: string;
  priceTag: string;
  description: string;
  bullets: string[];
  metaLabel: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  impactMetric: string;
  verified?: boolean;
  tags: string[];
  summary: string;
  problem: string;
  strategy: string[];
  outcomes: { label: string; value: string }[];
  recognition?: string;
}

export interface AccordionEntry {
  id: string;
  category: "Career & Education" | "FAQs";
  title: string;
  meta: string;
  content: string[];
}

export const HERO_METRICS: MetricItem[] = [
  { value: "16+ YRS", label: "Experience Since 2008" },
  { value: "400%", label: "Times Now Navbharat Growth" },
  { value: "68.3M", label: "Monthly Client Views" },
  { value: "600+", label: "Creators & Students Trained" },
];

export const MEDIA_HOUSES = [
  "Zee Media",
  "Times Group",
  "Jagran New Media",
  "One World News",
  "Apple",
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    chapter: "01",
    period: "2008 – 2019",
    title: "The Engineering & Tech Foundation",
    narrative:
      "Originally from Jehanabad, Bihar, I moved to Delhi and started working in 2008—beginning at a call centre, progressing to Network Engineering, and spending three years as an Apple Engineer handling both software and hardware. Those early years built my systems-first mindset.",
    highlight: "MCA (JNU, 2014) • Apple Engineer • Network Engineer",
  },
  {
    chapter: "02",
    period: "2019 – 2025",
    title: "Scaling India's Leading Digital Newsrooms",
    narrative:
      "In 2019, I stepped into digital media—moving from One World News to Zee News, Times Now Navbharat, and Dainik Jagran as Deputy Manager (Video SEO). At Times Now Navbharat, we delivered up to 400% growth, taking monthly views from 40–50M to 200–250M and revenue from $15–20K to $100–150K/month.",
    highlight: "Appreciated by Times Group CEO on LinkedIn • 400% Growth",
  },
  {
    chapter: "03",
    period: "NOV 2025 – MAR 2026",
    title: "Building Independent Digital Products",
    narrative:
      "In November 2025, I ventured into digital products—researching winning offers across Etsy and the Meta Ad Library. The beginning wasn't easy: I lost ₹40,000–50,000 on early Meta ad tests before cracking the right landing pages and prompt bundles. By March 2026, I crossed ₹1 lakh and built a steady ₹30,000–50,000/month product engine.",
    highlight: "₹50K–80K Peak Months • ₹1L+/mo Training Vertical",
  },
  {
    chapter: "04",
    period: "TODAY",
    title: "Growth Partner, Educator & Creator",
    narrative:
      "Today I manage YouTube and social handles for Bollywood clients, podcasters, and public figures on monthly retainers, run my own verified 100K-follower page (Shravee Entertainment), and teach 600+ students live in simple Hindi how to grow, monetise, and build with AI.",
    highlight: "8–10 Monthly Retainers • 100+ Active Students",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "channel-management",
    icon: "tv",
    title: "Channel Management",
    priceTag: "₹30K – ₹1L / MO",
    description:
      "Full-stack YouTube, Facebook, and Instagram growth and monetisation management for creators, artists, and public figures.",
    bullets: [
      "Daily handle management & trending topic strategy",
      "Monetisation setup, bonus clearing & payout optimisation",
      "Platform updates with clear weekly & monthly execution",
    ],
    metaLabel: "MONTHLY RETAINER",
    ctaLabel: "Discuss Retainer",
    ctaHref: "https://superprofile.bio/bookings/digitalarvee",
  },
  {
    id: "coaching-ai",
    icon: "users",
    title: "1-on-1 Coaching & AI",
    priceTag: "FROM ₹1,000 / SESSION",
    description:
      "Live, personalised mentorship in simple Hindi—covering single or multi-platform growth and practical AI content workflows.",
    bullets: [
      "YT only ₹15K/mo • YT + FB ₹20K/mo • Full stack ₹35K/mo",
      "AI workflows (Claude, ChatGPT, Google Flow): ₹14K / 7-day",
      "Start with a ₹99 or ₹499 1-on-1 clarity consultation",
    ],
    metaLabel: "LIVE IN SIMPLE HINDI",
    ctaLabel: "Book Consultation",
    ctaHref: "https://superprofile.bio/bookings/digitalarvee",
  },
  {
    id: "digital-products",
    icon: "sparkles",
    title: "Digital Products & Ads",
    priceTag: "₹10,000 CHALLENGE",
    description:
      "Hands-on system to research winning digital products, build high-converting landing pages, and launch Meta ads.",
    bullets: [
      "15-day live launch challenge: build, page & ads live",
      "3-month mentorship program (₹35K/mo or ₹1L total)",
      "AI scriptwriting, ad creatives & Meta Ad Library research",
    ],
    metaLabel: "PRODUCT LAUNCHES",
    ctaLabel: "Start Launching",
    ctaHref: "https://superprofile.bio/bookings/digitalarvee",
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "times-now-navbharat",
    title: "Times Now Navbharat",
    subtitle: "Bennett, Coleman & Co. Ltd (Times Group) • Noida",
    category: "Enterprise Media",
    period: "2022 – 2023",
    impactMetric: "400% Growth • $100K–$150K/mo",
    verified: true,
    tags: ["YouTube SEO", "Facebook Growth", "Monetisation"],
    summary:
      "Scaled YouTube and Facebook views from 40–50M to 200–250M monthly and grew monthly channel revenue from $15K–20K to $100K–150K.",
    problem:
      "Accelerating both audience reach and monetisation efficiency across high-volume news video output while upskilling the internal editorial and video teams.",
    strategy: [
      "Rebuilt Video SEO workflows, Shorts/Reels packaging, and real-time trending topic response across YouTube and Facebook.",
      "Audited and optimised every platform monetisation lever, live-streaming workflow, and revenue option.",
      "Trained the full internal team hands-on on YouTube and Facebook algorithms, live tools, and revenue features.",
    ],
    outcomes: [
      { label: "Overall Growth", value: "Up to 400%" },
      { label: "Monthly Views", value: "40–50M → 200–250M" },
      { label: "Monthly Revenue", value: "$15K–20K → $100K–150K" },
      { label: "Recognition", value: "CEO LinkedIn Praise" },
    ],
    recognition:
      "The team's 400% growth milestone was publicly appreciated on LinkedIn by the company's CEO.",
  },
  {
    slug: "ujjawal-trivedi-growth",
    title: "Ujjawal Trivedi",
    subtitle: "Award-Winning Film Reviewer & Podcaster",
    category: "Client Growth",
    period: "ACTIVE CLIENT",
    impactMetric: "68.3M FB Views • 735K IG Followers",
    verified: true,
    tags: ["Facebook", "Instagram", "Reels", "Monetisation"],
    summary:
      "Delivered 68.3M Facebook views (22M viewers, $1.7K earnings in 28 days) alongside 735K main Instagram followers and 49.2M monthly IG views.",
    problem:
      "High-frequency film review and podcast clips needed consistent packaging, cross-platform distribution, and monetisation optimisation.",
    strategy: [
      "Structured high-retention video hooks and daily publishing cadence tailored to film reviews and podcast moments.",
      "Optimised Facebook monetisation settings, engagement loops, and bonus eligibility.",
      "Expanded ecosystem reach across main handle, Ujjawal Trivedi Talks (137K), and verified Ujjawal Trivedi Reviews (46.5K).",
    ],
    outcomes: [
      { label: "FB Views (28 Days)", value: "68.3M Views" },
      { label: "FB Reach & Engagement", value: "22M Viewers • 3.1M Eng." },
      { label: "FB Earnings (28 Days)", value: "$1.7K" },
      { label: "Main IG (30 Days)", value: "735K Followers • 49.2M Views" },
      { label: "IG Talks Handle", value: "137K Followers • 15.4M Views" },
      { label: "IG Reviews (Verified)", value: "46.5K Followers" },
    ],
  },
  {
    slug: "shravee-entertainment",
    title: "Shravee Entertainment",
    subtitle: "Owned & Verified Facebook Digital Creator Page",
    category: "Owned Asset",
    period: "100K FOLLOWERS",
    impactMetric: "987K Views (+3,000%) • 100K Followers",
    verified: true,
    tags: ["Owned Page", "Facebook Reels", "Monetisation"],
    summary:
      "Built and scaled an owned, verified 100K-follower Facebook entertainment page—reaching 987,361 views (+3,000%) and 23,087 engagements (+9,000%) in 28 days.",
    problem:
      "Demonstrating repeatable organic growth and turning a near-zero-earning page into a consistent, verified creator asset.",
    strategy: [
      "Executed a disciplined publishing cadence—36 posts and 39 stories in a single week—around TV serial updates and celebrity trends.",
      "Focused on high-shareability Reels and rapid trend turnaround to trigger algorithmic distribution.",
      "Configured full Facebook page monetisation and payout infrastructure.",
    ],
    outcomes: [
      { label: "Page Followers", value: "100K (Verified)" },
      { label: "28-Day Views", value: "987,361 (+3,000%+)" },
      { label: "28-Day Engagements", value: "23,087 (+9,000%+)" },
      { label: "28-Day New Follows", value: "4,645 (+2,000%+)" },
      { label: "Earnings Trajectory", value: "$55.78 (from ~zero)" },
      { label: "Weekly Output", value: "36 Posts • 39 Stories" },
    ],
  },
  {
    slug: "digital-products-engine",
    title: "Digital Products & AI Prompt Bundles",
    subtitle: "Independent Product & Training Business",
    category: "Digital Products",
    period: "2025 – PRESENT",
    impactMetric: "₹30K–80K/mo Products • ₹1L+/mo Training",
    verified: true,
    tags: ["Meta Ads", "Landing Pages", "AI Workflows"],
    summary:
      "Turned early ₹40K–50K Meta ad testing losses into a profitable prompt-bundle & PLR business crossing ₹1L by March 2026, plus ₹1L+/month in product training.",
    problem:
      "Breaking into digital products required identifying winning offers, building conversion-ready landing pages, and mastering Meta ad unit economics.",
    strategy: [
      "Researched proven demand patterns via Etsy, Instagram ads, and the Meta Ad Library.",
      "Built custom prompt bundles, PLR offers, and landing pages using ChatGPT, Claude, and AI creative tools.",
      "Iterated ad creatives and funnel messaging after initial testing losses until unit economics turned profitable.",
    ],
    outcomes: [
      { label: "Milestone (Mar 2026)", value: "Crossed ₹1 Lakh Total" },
      { label: "Monthly Product Sales", value: "₹30K–50K (₹50K–80K Peak)" },
      { label: "Product Training", value: "₹1 Lakh+ / Month" },
      { label: "AI Coaching Sessions", value: "₹2,000 / Session" },
    ],
  },
];

export const ACCORDION_ENTRIES: AccordionEntry[] = [
  {
    id: "career-timeline",
    category: "Career & Education",
    title: "Full Career Timeline (2008 – Present)",
    meta: "16+ YEARS",
    content: [
      "2025 – Present: Independent Digital Growth Consultant, Trainer & Business Coach (New Delhi).",
      "Jun 2023 – Mar 2025: Deputy Manager (Video SEO), Jagran New Media / Dainik Jagran (Noida).",
      "Jan 2022 – May 2023: Assistant Manager, Bennett, Coleman & Co. Ltd / Times Now Navbharat (Noida).",
      "Dec 2019 – Dec 2021: Senior SEO Executive (YouTube), Zee Media Corporation Ltd / Zee News (Noida).",
      "Mar 2019 – Dec 2019: Digital Marketing Executive, One World News.",
      "2008 – 2019: Call centre executive, Network Engineer, and 3 years as an Apple Engineer (software & hardware).",
    ],
  },
  {
    id: "education-certs",
    category: "Career & Education",
    title: "Education & Platform Certifications",
    meta: "VERIFIED CREDENTIALS",
    content: [
      "MCA — Jaipur National University (JNU), Jaipur (2014).",
      "Google Ads Video Certification (YouTube Certified, Apr 2024) & Search Advertising.",
      "Meta Create Reels (Jan 2024), HubSpot Academy SEO (Oct 2024), DSIM Digital Marketing.",
      "Meta Verified, YouTube Verified, and Google Verified.",
    ],
  },
  {
    id: "faq-live-hindi",
    category: "FAQs",
    title: "Are classes live or recorded, and in which language?",
    meta: "COACHING FORMAT",
    content: [
      "All classes are 100% live, taught in simple Hindi, and customised to your current level and goals.",
      "Available 1-on-1 or in small batches across weekly, monthly, 3-month, and 6-month tracks.",
    ],
  },
  {
    id: "faq-single-platform",
    category: "FAQs",
    title: "Can I learn a single platform only?",
    meta: "PRICING",
    content: [
      "Yes. YouTube-only coaching is ₹15,000/month, YouTube + Facebook is ₹20,000/month, and the full stack (YT + FB + IG + Digital Products) is ₹35,000/month.",
    ],
  },
  {
    id: "faq-faceless",
    category: "FAQs",
    title: "Do I need to show my face on camera?",
    meta: "CONTENT FORMAT",
    content: [
      "No, it isn't essential. Many pages grow and monetise without the creator on camera using strong scripts, editing, and AI content workflows.",
    ],
  },
  {
    id: "faq-guarantee",
    category: "FAQs",
    title: "Do you guarantee specific earnings?",
    meta: "DISCLAIMER",
    content: [
      "No one can guarantee earnings. Past results reflect real execution, and what you earn depends on your effort and consistency. Results vary with effort and consistency.",
    ],
  },
];

export const CONTACT_LINKS = {
  consultation: "https://superprofile.bio/bookings/digitalarvee",
  whatsapp: "https://wa.me/917827113968",
  email: "techarvee@gmail.com",
  linkedin: "https://www.linkedin.com/in/rveerma/",
  instagram: "https://www.instagram.com/digitaltechravi",
  facebook: "https://www.facebook.com/share/1G4RXzCzQx/",
};
