// ============================================================
// SYSTEM MAP DATA — Full 3-level node/edge graph
// ============================================================

export type NodeLevel = 1 | 2 | 3;

export type NodeStatus = "active" | "archived" | "wip" | "stable" | "experimental" | "prototype";
export type NodeCategory = "problems" | "challenges" | "decisions" | "edge_cases";

export const CATEGORY_COLORS: Record<NodeCategory, string> = {
  problems: "#F59E0B",   // Amber
  challenges: "#00E5FF", // Cyan
  decisions: "#7A5CFF",  // Purple
  edge_cases: "#EF4444", // Red
};

export interface SystemNode {
  id: string;
  label: string;
  level: NodeLevel;
  type?: "core" | "project" | "subsystem" | "task" | "ghost";
  parentId?: string;
  x: number;
  y: number;
  status: NodeStatus;
  category?: NodeCategory;
  insight?: string;
  depthLevel?: 1 | 2 | 3;
  depth?: {
    problems: string[];
    challenges: string[];
    decisions: string[];
    edge_cases: string[];
  };
  tech?: string[];
  panel?: {
    title: string;
    problem: string;
    challenges: string[];
    solution: string;
    decisions: string[];
    impact: string;
  };
  links?: {
    github?: string;
    demo?: string;
  };
  identity?: {
    subtitle: string;
    location: string;
    description: string;
    approach: string[];
    capabilities: string[];
    endpoints: { label: string; url: string }[];
    focus: string[];
  };
}

export interface SystemEdge {
  id: string;
  from: string;
  to: string;
  type?: "primary" | "secondary";
  strength?: "strong" | "medium" | "weak";
}

// ─────────────────────────────────────────────
// LEVEL 1 — Core Systems
// ─────────────────────────────────────────────
const L1_NODES: SystemNode[] = [
  {
    id: "dorze",
    label: "Dorze Tours Platform",
    level: 1,
    x: 500,
    y: 300,
    status: "active",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    links: {
      demo: "https://dorzetours.com",
    },
    panel: {
      title: "Dorze Tours Platform",
      problem:
        "Tour operators in the Dorze region lacked a digital presence. Bookings were handled by phone calls and paper, leading to double-bookings, missed customers, and zero analytics.",
      challenges: [
        "Real-time seat availability across multiple tour packages",
        "Stripe payment integration with refund logic",
        "Multi-timezone date handling for international tourists",
        "Admin dashboard that non-technical operators could use",
      ],
      solution:
        "Built a full-stack booking platform with server-side rendering for SEO, real-time availability locking via PostgreSQL advisory locks, and a clean operator dashboard with visual booking calendars.",
      decisions: [
        "Chose Next.js over CRA for SSR/SEO benefits — tour discovery is search-driven",
        "PostgreSQL advisory locks instead of optimistic concurrency — zero double-booking tolerance",
        "Stripe webhooks with idempotency keys to handle payment edge cases",
        "Row-level security in Supabase for multi-tenant admin isolation",
      ],
      impact:
        "Enabled 3 tour operators to move fully online. Reduced booking errors to zero. First month saw 40+ digital bookings with zero support calls.",
    },
  },
  {
    id: "vibespot",
    label: "VibeSpot Mobile App",
    level: 1,
    x: 1200,
    y: 300,
    status: "active",
    tech: ["React Native", "Expo", "Firebase", "Google Maps"],
    links: {
      github: "https://github.com/NTDK5/vibespot-native",
      demo: "https://vibespot.app",
    },
    panel: {
      title: "VibeSpot Mobile App",
      problem:
        "Discovering authentic local spots (cafes, parks, hidden gems) in a new city is broken. Google Maps shows ratings but not 'vibe'. People want to know: is this place chill right now?",
      challenges: [
        "Real-time vibe data that degrades over time without new input",
        "Map clustering performance with 1000+ pins",
        "Vibe reaction system that doesn't feel spammy",
        "Offline-first UX for poor connectivity areas",
      ],
      solution:
        "Built a React Native app with a custom vibe decay algorithm — recent reactions weigh more than old ones. Map uses quadtree clustering. Reactions have rate limiting per user per location.",
      decisions: [
        "Firebase Realtime DB for vibe scores — sub-second sync across clients",
        "Expo for rapid cross-platform iteration without native build complexity",
        "Custom decay formula: vibe = Σ(reaction_weight / (1 + hours_elapsed))",
        "React Native Maps with supercluster — handles 2000+ pins at 60fps",
      ],
      impact:
        "Used by 200+ early adopters in beta. Average session time: 4.2 minutes. Vibe accuracy rated 4.6/5 by testers.",
    },
  },
  {
    id: "unfollowers",
    label: "Instagram Unfollowers App",
    level: 1,
    x: 870,
    y: 620,
    status: "archived",
    tech: ["React", "Python", "File Parsing", "IndexedDB"],
    links: {
      github: "https://github.com/NTDK5/ig-unfollowers",
      demo: "https://ig-unfollowers.demo.com",
    },
    panel: {
      title: "Instagram Unfollowers Analyzer",
      problem:
        "Instagram removed third-party API access for follower tracking. Users wanted to track who unfollowed them without violating ToS or using shady scraping tools.",
      challenges: [
        "Parsing Instagram's own data export format (changes periodically)",
        "Client-side only — no server, no data storage, full privacy",
        "Handling exports with 10,000+ followers without UI freezing",
        "Displaying diff between two exports meaningfully",
      ],
      solution:
        "Pure client-side React app that parses Instagram JSON exports in-browser. Uses Web Workers for large file parsing. Results stored in IndexedDB for cross-session comparison.",
      decisions: [
        "Web Workers for parsing — keeps UI thread at 60fps during 50MB file reads",
        "IndexedDB over localStorage — handles large datasets without 5MB limit",
        "No server backend — privacy-first by design, zero data leaves the device",
        "Custom diff algorithm: O(n log n) using sorted merge instead of naive comparison",
      ],
      impact:
        "4,000+ downloads. Zero privacy complaints. Featured in 3 Instagram productivity blogs. 98% accuracy on format variations tested.",
    },
  },
  {
    id: "crypto-app",
    label: "Crypto Trading App",
    level: 1,
    type: "project",
    x: 500,
    y: 750,
    status: "active",
    tech: ["React", "WebSocket", "Node.js"],
    links: {
      github: "https://github.com/NTDK5/crypto_trading_app_backend",
      demo: "https://crypto-trading-app-h65r.onrender.com",
    },
    panel: {
      title: "Crypto Trading App",
      problem: "Need a clear, real-time interface for market price data and simple trading without the clutter of traditional exchanges.",
      challenges: [
        "Handling high-frequency WebSocket data for live prices",
        "Managing charting state without performance drops",
        "Designing an intuitive, clutter-free trading UI"
      ],
      solution: "Developed a real-time trading platform with a focus on simplicity. Used WebSockets for live data and optimized re-renders for the candlestick charts.",
      decisions: [
        "WebSockets for real-time market data over REST polling",
        "Optimized charting component for smooth performance",
        "Separation of concerns in state management"
      ],
      impact: "Provides users with a reliable, instant view of market movements and clean trading execution."
    }
  },
  {
    id: "filmnet",
    label: "Filmnet Streaming",
    level: 1,
    type: "project",
    x: 1400,
    y: 750,
    status: "active",
    tech: ["Next.js", "Vercel", "Tailwind CSS"],
    links: {
      github: "https://github.com/NTDK5/filmnet",
      demo: "https://filmnet-beta.vercel.app",
    },
    panel: {
      title: "Filmnet Streaming Platform",
      problem: "Free movie and TV show streaming websites are often filled with intrusive ads and poor UI. Users need a modern, clean streaming experience.",
      challenges: [
        "Aggregating distributed media streams seamlessly",
        "Optimizing video playback for various network conditions",
        "Building a fast, SEO-friendly catalog"
      ],
      solution: "Built a free movie and TV show streaming website using Next.js. Focuses on premium UI/UX, fast navigation, and reliable playback.",
      decisions: [
        "Next.js for static site generation of the catalog",
        "Vercel for edge network content delivery",
        "Tailwind CSS for rapid, responsive UI development"
      ],
      impact: "A beautifully designed, fast, and accessible entertainment hub for users."
    }
  },
  {
    id: "mickias-portfolio",
    label: "Mickias Girma Portfolio",
    level: 1,
    type: "project",
    x: 950,
    y: 850,
    status: "active",
    tech: ["React", "Netlify", "Framer Motion"],
    links: {
      github: "https://github.com/NTDK5/Mickias-Girma",
      demo: "https://mickias-portfolio.netlify.app",
    },
    panel: {
      title: "Mickias Girma Art Portfolio",
      problem: "A digital artist needs a way to showcase their high-quality visual art without the platform's UI distracting from the work.",
      challenges: [
        "Loading layout-heavy, high-res images quickly",
        "Creating smooth, gallery-like transitions",
        "Ensuring the UI remains extremely minimal"
      ],
      solution: "Designed and developed a gallery-first portfolio. Integrated Framer Motion for elegant page transitions and optimized image loading to prioritize the artwork.",
      decisions: [
        "Image optimization pipeline for high-res art",
        "Framer Motion for subtle, premium interactions",
        "Netlify for seamless continuous deployment"
      ],
      impact: "Gives the artist a professional, zero-distraction gallery to land high-profile clients."
    }
  },
  {
    id: "core-natan",
    label: "Natan Tamiru",
    level: 1,
    type: "core",
    x: 820,
    y: 450,
    status: "active",
    identity: {
      subtitle: "System Architect",
      location: "Ethiopia",
      description: "I build systems that solve real-world problems, focusing on product thinking, performance, and user experience.",
      approach: [
        "System-first thinking",
        "Product-driven development",
        "Real-world problem solving"
      ],
      capabilities: [
        "Fullstack System Design",
        "Payment & Booking Logic",
        "Offline-first Applications",
        "Interactive UI Engineering"
      ],
      endpoints: [
        { label: "GitHub", url: "https://github.com/NTDK5" },
        { label: "Email", url: "mailto:natantamiru18@gmail.com" },
        { label: "LinkedIn", url: "#" }
      ],
      focus: [
        "Building advanced UI systems",
        "Exploring offline-first applications",
        "Open to impactful opportunities"
      ]
    }
  }
];

// ─────────────────────────────────────────────
// LEVEL 2 — Subsystems
// ─────────────────────────────────────────────
const L2_NODES: SystemNode[] = [
  // Dorze
  {
    id: "dorze-booking",
    label: "Booking Engine",
    level: 2,
    parentId: "dorze",
    x: 300,
    y: 120,
    status: "active",
    tech: ["PostgreSQL", "Next.js API Routes"],
    panel: {
      title: "Dorze — Booking Engine",
      problem: "Managing concurrent tour seat reservations without race conditions.",
      challenges: [
        "Concurrent booking requests for same slot",
        "Partial payment failures mid-booking",
        "Timezone normalization for international customers",
      ],
      solution:
        "Implemented a two-phase booking flow: reserve (soft lock) → payment → confirm (hard lock). Advisory locks prevent concurrent writes on the same availability row.",
      decisions: [
        "Two-phase commit pattern for atomicity",
        "Soft reservations expire after 10 minutes",
        "PostgreSQL advisory locks over application-level mutex",
      ],
      impact: "Zero double-bookings across 200+ confirmed reservations.",
    },
  },
  {
    id: "dorze-payment",
    label: "Payment System",
    level: 2,
    parentId: "dorze",
    x: 480,
    y: 100,
    status: "active",
    tech: ["Stripe", "Webhooks", "Idempotency"],
    panel: {
      title: "Dorze — Payment System",
      problem: "Handling Stripe payment edge cases: network failures, duplicate webhooks, partial refunds.",
      challenges: [
        "Idempotent webhook handling",
        "Refund logic tied to booking cancellation policy",
        "Currency conversion for multi-currency support",
      ],
      solution:
        "Stripe webhooks with signature verification + idempotency keys stored in DB. Refund eligibility computed server-side based on days to tour departure.",
      decisions: [
        "Idempotency keys prevent duplicate charge processing",
        "Webhook retry logic with exponential backoff",
        "Cancellation policy enforced at API layer, not client",
      ],
      impact: "Zero duplicate charges. Refund disputes resolved automatically in 3 of 4 cases.",
    },
  },
  {
    id: "dorze-availability",
    label: "Availability Logic",
    level: 2,
    parentId: "dorze",
    x: 660,
    y: 120,
    status: "active",
    tech: ["PostgreSQL", "Date-fns"],
    panel: {
      title: "Dorze — Availability Logic",
      problem: "Operators need to set availability rules (blackout dates, seasonal overrides, slot caps) without writing code.",
      challenges: [
        "Recurrence rules (weekly schedules with exceptions)",
        "Capacity management per slot",
        "Operator-side vs system-defined blackouts",
      ],
      solution:
        "iCal-inspired recurrence rules stored as JSON. A server-side resolver materializes available dates on demand for any range.",
      decisions: [
        "RRULE-like JSON format — avoids ical library overhead",
        "Availability computed on-demand, not pre-generated",
        "Blackout dates stored separately for easy operator editing",
      ],
      impact: "Operators set up full seasonal schedules in under 10 minutes.",
    },
  },
  {
    id: "dorze-admin",
    label: "Admin Dashboard",
    level: 2,
    parentId: "dorze",
    x: 400,
    y: 500,
    status: "active",
    tech: ["Next.js", "Recharts", "Supabase RLS"],
    panel: {
      title: "Dorze — Admin Dashboard",
      problem: "Tour operators need to manage bookings, view revenue, and update availability — without technical knowledge.",
      challenges: [
        "Multi-operator data isolation",
        "Real-time booking notifications",
        "Mobile-friendly calendar interface",
      ],
      solution:
        "Role-based dashboard with Supabase Row Level Security. Each operator sees only their data. Calendar view with drag-to-block dates. Push notifications for new bookings.",
      decisions: [
        "Supabase RLS over application-level filtering — security at DB level",
        "Recharts for revenue visualization — lightweight and customizable",
        "React-Day-Picker for calendar — accessible and keyboard-navigable",
      ],
      impact: "All 3 operators moved from WhatsApp-based management to full dashboard within 1 week.",
    },
  },

  // VibeSpot
  {
    id: "vibespot-map",
    label: "Map Filtering",
    level: 2,
    parentId: "vibespot",
    x: 1000,
    y: 120,
    status: "active",
    tech: ["React Native Maps", "Supercluster"],
    panel: {
      title: "VibeSpot — Map Filtering",
      problem: "With thousands of pins, the map becomes unusable. Users need to filter by vibe type, distance, and time.",
      challenges: [
        "Cluster performance at high zoom-out levels",
        "Filter state synced with visible map region",
        "Custom cluster markers with vibe color coding",
      ],
      solution:
        "Supercluster for spatial indexing + clustering. Filter state stored in Zustand. Custom cluster renderer shows dominant vibe color.",
      decisions: [
        "Supercluster over Google Maps built-in — more control over cluster appearance",
        "Zustand for filter state — minimal re-renders vs Context",
        "Debounced region change handler — prevents excess Firebase reads",
      ],
      impact: "Map renders 2,000+ pins at 60fps. Filter response time under 50ms.",
    },
  },
  {
    id: "vibespot-discovery",
    label: "Spot Discovery",
    level: 2,
    parentId: "vibespot",
    x: 1180,
    y: 100,
    status: "active",
    tech: ["Firebase", "Geohash"],
    panel: {
      title: "VibeSpot — Spot Discovery",
      problem: "Users need to find nearby spots without fetching the entire database.",
      challenges: [
        "Location-based queries at scale",
        "New spot suggestion algorithm",
        "Privacy-safe location handling",
      ],
      solution:
        "Geohash-based Firebase queries. User location encoded to precision 6 (~1km²). Query fetches neighboring geohash cells for complete coverage.",
      decisions: [
        "Geohash over lat/lng range queries — works with Firebase's single-field indexing",
        "Precision 6 balances coverage vs query count",
        "Location never stored server-side — all proximity logic on device",
      ],
      impact: "Discovery queries complete in under 200ms at precision 6.",
    },
  },
  {
    id: "vibespot-reactions",
    label: "Vibe Reaction System",
    level: 2,
    parentId: "vibespot",
    x: 1360,
    y: 120,
    status: "active",
    tech: ["Firebase", "Cloud Functions"],
    panel: {
      title: "VibeSpot — Vibe Reaction System",
      problem: "Vibe reactions need to feel meaningful without being gameable or spammy.",
      challenges: [
        "Rate limiting without server-side user auth",
        "Vibe score decay formula",
        "Reaction conflict resolution (concurrent writes)",
      ],
      solution:
        "Firebase Cloud Functions enforce rate limits via device ID + timestamp. Vibe score is a weighted sum with exponential time decay. Concurrent writes use Firebase transactions.",
      decisions: [
        "Exponential decay: score × e^(-λt) where λ = 0.1 per hour",
        "Firebase transactions for atomic score updates",
        "Device ID rate limiting — anonymous-friendly without full auth",
      ],
      impact: "Vibe scores reflect current reality. Tested: 4.6/5 accuracy rating from beta users.",
    },
  },
  {
    id: "vibespot-realtime",
    label: "Real-Time Updates",
    level: 2,
    parentId: "vibespot",
    x: 1220,
    y: 500,
    status: "active",
    tech: ["Firebase Realtime DB", "React Native"],
    panel: {
      title: "VibeSpot — Real-Time Updates",
      problem: "Users need to see vibe changes happen live without polling or app restarts.",
      challenges: [
        "WebSocket connection management on mobile",
        "Unsubscribing stale listeners on navigation",
        "Handling reconnection on poor networks",
      ],
      solution:
        "Firebase Realtime DB listeners scoped to visible map region. Custom hook manages subscription lifecycle — auto-subscribes on focus, unsubscribes on blur.",
      decisions: [
        "Firebase Realtime DB over Firestore — lower latency for live data",
        "Custom useMapRegionListener hook — centralized subscription logic",
        "Exponential backoff on reconnect — handles subway / underground zones",
      ],
      impact: "Vibe updates visible to all users within 800ms of submission.",
    },
  },

  // Unfollowers
  {
    id: "unfollow-analyzer",
    label: "Offline Analyzer",
    level: 2,
    parentId: "unfollowers",
    x: 700,
    y: 690,
    status: "archived",
    tech: ["React", "Web Workers", "IndexedDB"],
    panel: {
      title: "Unfollowers — Offline Analyzer",
      problem: "Parsing a 50MB JSON export on the main thread freezes the browser for seconds.",
      challenges: [
        "Transferring large data to Web Worker",
        "Progress reporting back to UI",
        "Handling parse errors gracefully",
      ],
      solution:
        "Web Worker receives file as ArrayBuffer (zero-copy transfer). Worker posts progress events every 1000 records. UI shows live progress bar.",
      decisions: [
        "ArrayBuffer transfer over structured clone — 10× faster for large files",
        "Chunked parsing — 1000 records per tick avoids worker thread blocking",
        "Error boundaries around parser — malformed exports show helpful messages",
      ],
      impact: "50MB export parses in under 2 seconds. UI remains at 60fps throughout.",
    },
  },
  {
    id: "unfollow-parsing",
    label: "Data Parsing Engine",
    level: 2,
    parentId: "unfollowers",
    x: 900,
    y: 670,
    status: "archived",
    tech: ["JavaScript", "JSON"],
    panel: {
      title: "Unfollowers — Data Parsing Engine",
      problem: "Instagram's export format changes without notice, breaking parsers silently.",
      challenges: [
        "Format versioning detection",
        "Schema validation without crashing",
        "Handling mixed encoding (emoji, Arabic, Hebrew usernames)",
      ],
      solution:
        "Parser auto-detects format version via structural fingerprinting. Falls back to field-by-field extraction. Unicode normalization applied to all usernames before comparison.",
      decisions: [
        "Structural fingerprinting over version headers — Instagram doesn't version exports",
        "Zod for runtime schema validation — catches format changes early",
        "Unicode normalization form NFC — handles composite characters in usernames",
      ],
      impact: "98.7% parse success rate across 15 tested export format variations.",
    },
  },
  {
    id: "unfollow-detection",
    label: "Unfollower Detection Logic",
    level: 2,
    parentId: "unfollowers",
    x: 1050,
    y: 700,
    status: "archived",
    tech: ["JavaScript", "Set Operations"],
    panel: {
      title: "Unfollowers — Unfollower Detection Logic",
      problem: "Efficiently computing who unfollowed between two exports with 10,000+ users.",
      challenges: [
        "O(n²) naive comparison is too slow",
        "Username case sensitivity edge cases",
        "Handling renamed accounts between exports",
      ],
      solution:
        "Convert both follower lists to Sets. Unfollowers = Set A - Set B (set difference). Case-normalized before insertion. Rename detection via historical ID matching.",
      decisions: [
        "Set-based diff — O(n) vs O(n²) naive comparison",
        "Lowercase normalization before set insertion",
        "ID-based rename detection when available in export metadata",
      ],
      impact: "Diff computed in under 100ms for 10,000+ user lists.",
    },
  },
];

// ─────────────────────────────────────────────
// LEVEL 3 — Engineering Deep Nodes
// ─────────────────────────────────────────────
const L3_NODES: SystemNode[] = [
  // Dorze Booking Engine → deep nodes
  {
    id: "dorze-booking-lock",
    label: "Advisory Lock Strategy",
    level: 3,
    parentId: "dorze-booking",
    x: 180,
    y: 30,
    status: "active",
    panel: {
      title: "Advisory Lock Strategy",
      problem: "Why PostgreSQL advisory locks over row-level locks?",
      challenges: ["Row locks block reads in PostgreSQL", "Application-level mutex doesn't survive crashes"],
      solution: "pg_advisory_lock(slot_id) — session-level lock, auto-released on disconnect. Zero blocking reads.",
      decisions: ["Advisory locks over SELECT FOR UPDATE — avoids lock contention on reads", "Lock key = hash(tour_id, date, slot_index)"],
      impact: "Read performance unaffected during high-concurrency booking windows.",
    },
  },
  {
    id: "dorze-booking-expire",
    label: "Soft Reservation Expiry",
    level: 3,
    parentId: "dorze-booking",
    x: 280,
    y: 20,
    status: "active",
    panel: {
      title: "Soft Reservation Expiry",
      problem: "Users start booking but abandon before payment — seats stay locked.",
      challenges: ["Cron-based cleanup has race conditions", "Real-time availability recalculation needed"],
      solution: "Reservations have expires_at timestamp. Availability query filters out non-expired reservations. Pg_cron job cleans stale rows hourly.",
      decisions: ["Server-time timestamps only — no client time trust", "Availability = capacity - confirmed - non_expired_reserved"],
      impact: "Abandoned reservations auto-released within 10 minutes.",
    },
  },
  // Dorze Payment → deep nodes
  {
    id: "dorze-payment-idempotency",
    label: "Idempotency Key Design",
    level: 3,
    parentId: "dorze-payment",
    x: 480,
    y: 20,
    status: "active",
    panel: {
      title: "Idempotency Key Design",
      problem: "Network timeouts cause duplicate Stripe charge attempts.",
      challenges: ["Key must be deterministic", "Keys must expire to avoid DB bloat"],
      solution: "Key = SHA256(user_id + booking_id + amount + currency). Stored in DB with 24h TTL.",
      decisions: ["Deterministic key — same key = same outcome, Stripe idempotent", "24h TTL — longer than any realistic retry window"],
      impact: "Zero duplicate charges in production across 200+ transactions.",
    },
  },
  // VibeSpot Reactions → deep nodes
  {
    id: "vibespot-reactions-decay",
    label: "Vibe Decay Formula",
    level: 3,
    parentId: "vibespot-reactions",
    x: 1360,
    y: 30,
    status: "active",
    panel: {
      title: "Vibe Decay Formula",
      problem: "Old reactions shouldn't permanently skew a spot's vibe score.",
      challenges: ["Continuous decay would require re-computing all scores constantly", "Discrete decay loses precision"],
      solution: "Lazy evaluation: score computed at read time using stored reaction timestamps. score = Σ(weight_i × e^(-0.1 × hours_i))",
      decisions: ["Lazy evaluation — no background jobs needed", "λ = 0.1 chosen empirically (score halves in ~7 hours)"],
      impact: "Vibe scores reflect last 24h realistically. No background compute cost.",
    },
  },
  // Unfollowers Detection → deep nodes
  {
    id: "unfollow-detection-rename",
    label: "Rename Account Detection",
    level: 3,
    parentId: "unfollow-detection",
    x: 0,
    y: 0,
    status: "archived",
    panel: {
      title: "Rename Account Detection",
      problem: "Instagram allows username changes. A renamed account looks like an unfollow + new follow.",
      challenges: ["Export doesn't always include persistent user IDs", "False positives confuse users"],
      solution: "When export includes user_id field, track by ID not username. Show rename indicator in diff UI. Fall back to username-only when IDs unavailable.",
      decisions: ["ID-first matching when available", "Rename shown as [renamed] in UI, not as unfollow", "Graceful degradation when IDs missing"],
      impact: "Eliminated the most common false-positive complaint from early users.",
    },
  },
];

const NEW_L2_NODES: SystemNode[] = [
  // Crypto App
  { id: "crypto-market", label: "Market Data Engine", level: 2, parentId: "crypto-app", x: 0, y: 0, status: "active", insight: "High-frequency processing", panel: { title: "Market Data Engine", problem: "Handling real-time price updates", challenges: ["Managing API rate limits"], solution: "Websocket streamer", decisions: ["Used WebSockets over polling"], impact: "Sub-millisecond latency" } },
  { id: "crypto-sim", label: "Trading Simulation", level: 2, parentId: "crypto-app", x: 0, y: 0, status: "active", insight: "Virtual state management", panel: { title: "Trading Simulation", problem: "Simulating buy/sell logic", challenges: ["Handling edge cases (insufficient balance)"], solution: "Optmistic engine", decisions: ["Syncing virtual wallet state"], impact: "Realistic paper trading" } },
  { id: "crypto-wallet", label: "Wallet System", level: 2, parentId: "crypto-app", x: 0, y: 0, status: "active", panel: { title: "Wallet System", problem: "State management", challenges: [], solution: "", decisions: [], impact: "" } },
  { id: "crypto-ui", label: "UI Dashboard", level: 2, parentId: "crypto-app", x: 0, y: 0, status: "active", panel: { title: "UI Dashboard", problem: "Complex rendering", challenges: [], solution: "", decisions: [], impact: "" } },

  // Filmnet
  { id: "filmnet-agg", label: "Content Aggregation", level: 2, parentId: "filmnet", x: 0, y: 0, status: "active", panel: { title: "Content Aggregation", problem: "", challenges: [], solution: "", decisions: [], impact: "" } },
  { id: "filmnet-stream", label: "Video Streaming Handler", level: 2, parentId: "filmnet", x: 0, y: 0, status: "active", insight: "Core bandwidth logic", panel: { title: "Video Streaming Handler", problem: "Handling buffering states", challenges: ["Adaptive quality management"], solution: "HLS.js implementation", decisions: ["Network failure recovery strategies"], impact: "Continuous playback" } },
  { id: "filmnet-rec", label: "Recommendation Logic", level: 2, parentId: "filmnet", x: 0, y: 0, status: "active", insight: "Algorithm processing", panel: { title: "Recommendation Logic", problem: "Filtering irrelevant content", challenges: ["Similar movie matching"], solution: "Tag-based matching", decisions: ["User preference tracking"], impact: "Higher click-through rate" } },
  { id: "filmnet-ui", label: "UI Player System", level: 2, parentId: "filmnet", x: 0, y: 0, status: "active", panel: { title: "UI Player System", problem: "", challenges: [], solution: "", decisions: [], impact: "" } },

  // Mickias
  { id: "mickias-cms", label: "Content Management", level: 2, parentId: "mickias-portfolio", x: 0, y: 0, status: "active", panel: { title: "Content Management", problem: "", challenges: [], solution: "", decisions: [], impact: "" } },
  { id: "mickias-gallery", label: "Gallery Rendering", level: 2, parentId: "mickias-portfolio", x: 0, y: 0, status: "active", insight: "Frontend optimization", panel: { title: "Gallery Rendering", problem: "Grid layout responsiveness", challenges: ["Image optimization"], solution: "Next.js Image", decisions: ["Lazy loading strategy"], impact: "Fast LCP" } },
  { id: "mickias-anim", label: "Animation System", level: 2, parentId: "mickias-portfolio", x: 0, y: 0, status: "active", insight: "Framer Motion core", panel: { title: "Animation System", problem: "Smooth transitions", challenges: ["Performance optimization"], solution: "Framer Motion primitives", decisions: ["Reducing layout shift by absolute positioning components"], impact: "60fps animations" } },
  { id: "mickias-contact", label: "Contact System", level: 2, parentId: "mickias-portfolio", x: 0, y: 0, status: "active", panel: { title: "Contact System", problem: "", challenges: [], solution: "", decisions: [], impact: "" } },
];

// ─────────────────────────────────────────────
// EDGES
// ─────────────────────────────────────────────
const RAW_EDGES: SystemEdge[] = [
  // L1 → L2
  { id: "e-dorze-booking", from: "dorze", to: "dorze-booking", type: "primary" },
  { id: "e-dorze-payment", from: "dorze", to: "dorze-payment", type: "primary" },
  { id: "e-dorze-availability", from: "dorze", to: "dorze-availability", type: "primary" },
  { id: "e-dorze-admin", from: "dorze", to: "dorze-admin", type: "primary" },

  { id: "e-vibespot-map", from: "vibespot", to: "vibespot-map", type: "primary" },
  { id: "e-vibespot-discovery", from: "vibespot", to: "vibespot-discovery", type: "primary" },
  { id: "e-vibespot-reactions", from: "vibespot", to: "vibespot-reactions", type: "primary" },
  { id: "e-vibespot-realtime", from: "vibespot", to: "vibespot-realtime", type: "primary" },

  { id: "e-unfollowers-analyzer", from: "unfollowers", to: "unfollow-analyzer", type: "primary" },
  { id: "e-unfollowers-parsing", from: "unfollowers", to: "unfollow-parsing", type: "primary" },
  { id: "e-unfollowers-detection", from: "unfollowers", to: "unfollow-detection", type: "primary" },

  // New Crypto Edges
  { id: "e-crypto-market", from: "crypto-app", to: "crypto-market", type: "primary" },
  { id: "e-crypto-sim", from: "crypto-app", to: "crypto-sim", type: "primary" },
  { id: "e-crypto-wallet", from: "crypto-app", to: "crypto-wallet", type: "primary" },
  { id: "e-crypto-ui", from: "crypto-app", to: "crypto-ui", type: "primary" },

  // New Filmnet Edges
  { id: "e-filmnet-agg", from: "filmnet", to: "filmnet-agg", type: "primary" },
  { id: "e-filmnet-stream", from: "filmnet", to: "filmnet-stream", type: "primary" },
  { id: "e-filmnet-rec", from: "filmnet", to: "filmnet-rec", type: "primary" },
  { id: "e-filmnet-ui", from: "filmnet", to: "filmnet-ui", type: "primary" },

  // New Portfolio Edges
  { id: "e-portfolio-cms", from: "mickias-portfolio", to: "mickias-cms", type: "primary" },
  { id: "e-portfolio-gallery", from: "mickias-portfolio", to: "mickias-gallery", type: "primary" },
  { id: "e-portfolio-anim", from: "mickias-portfolio", to: "mickias-anim", type: "primary" },
  { id: "e-portfolio-contact", from: "mickias-portfolio", to: "mickias-contact", type: "primary" },

  // Core Identity Edges
  { id: "e-core-dorze", from: "core-natan", to: "dorze", type: "primary" },
  { id: "e-core-vibespot", from: "core-natan", to: "vibespot", type: "primary" },
  { id: "e-core-unfollowers", from: "core-natan", to: "unfollowers", type: "primary" },
  { id: "e-core-crypto", from: "core-natan", to: "crypto-app", type: "primary" },
  { id: "e-core-filmnet", from: "core-natan", to: "filmnet", type: "primary" },
  { id: "e-core-portfolio", from: "core-natan", to: "mickias-portfolio", type: "primary" },

  // L2 → L3
  { id: "e-booking-lock", from: "dorze-booking", to: "dorze-booking-lock", type: "secondary" },
  { id: "e-booking-expire", from: "dorze-booking", to: "dorze-booking-expire", type: "secondary" },
  { id: "e-payment-idempotency", from: "dorze-payment", to: "dorze-payment-idempotency", type: "secondary" },
  { id: "e-reactions-decay", from: "vibespot-reactions", to: "vibespot-reactions-decay", type: "secondary" },
  { id: "e-detection-rename", from: "unfollow-detection", to: "unfollow-detection-rename", type: "secondary" },

  // Cross-system connections (interesting engineering relationships)
  { id: "e-cross-1", from: "dorze-payment", to: "dorze-booking", type: "secondary" },
  { id: "e-cross-2", from: "dorze-availability", to: "dorze-booking", type: "secondary" },
  { id: "e-cross-3", from: "vibespot-reactions", to: "vibespot-realtime", type: "secondary" },
  { id: "e-cross-4", from: "vibespot-discovery", to: "vibespot-map", type: "secondary" },
  { id: "e-cross-5", from: "unfollow-parsing", to: "unfollow-detection", type: "secondary" },
  { id: "e-cross-6", from: "unfollow-analyzer", to: "unfollow-parsing", type: "secondary" },
];

export const RAW_NODES: SystemNode[] = [...L1_NODES, ...L2_NODES, ...NEW_L2_NODES, ...L3_NODES];

// Auto-populate placeholder depth and metadata
const POPULATED_NODES: SystemNode[] = RAW_NODES.map((node) => {
  const n = { ...node };

  // 1. Assign random depthLevel
  if (!n.depthLevel) {
    if (n.level === 1) n.depthLevel = 3;
    else if (n.level === 2) n.depthLevel = Math.random() > 0.4 ? 2 : 1;
    else n.depthLevel = 1;
  }

  // 2. Assign default insight
  if (!n.insight) {
    n.insight =
      n.level === 1
        ? `Primary orchestrator for ${n.label}`
        : n.level === 2
          ? `Handles state and logic for ${n.label}`
          : `Deep engineering component: ${n.label}`;
  }

  // 3. Status mappings
  if (n.level === 1 && n.status === "active") n.status = "stable";
  if (n.level === 1 && n.status === "wip") n.status = "experimental";
  if (n.level === 1 && n.status === "archived") n.status = "prototype";

  // 4. Ghost nodes
  if (n.level === 2 && !n.panel?.problem && !n.panel?.title) {
    n.type = "ghost";
    n.label = "Exploration Node";
    n.insight = "Future expansion";
  }

  // 5. Setup depth arrays
  if (n.level === 2 && n.type !== "ghost") {
    n.depth = n.depth || { problems: [], challenges: [], decisions: [], edge_cases: [] };

    // Fallback population if empty
    if (n.depth.problems.length === 0 && n.panel?.problem) {
      n.depth.problems = [n.panel.problem];
    } else if (n.depth.problems.length === 0) {
      n.depth.problems = [`Scaling ${n.label} logic`, `Handling failures in ${n.label}`];
    }

    if (n.depth.challenges.length === 0 && n.panel?.challenges) {
      n.depth.challenges = [...n.panel.challenges];
    } else if (n.depth.challenges.length === 0) {
      n.depth.challenges = [`Preventing race conditions`, `Cache state logic`];
    }

    if (n.depth.decisions.length === 0 && n.panel?.decisions) {
      n.depth.decisions = [...n.panel.decisions];
    } else if (n.depth.decisions.length === 0) {
      n.depth.decisions = [`Used aggressive memoization`];
    }

    if (n.depth.edge_cases.length === 0) {
      n.depth.edge_cases = [`Network drops mid-operation`];
    }
  }

  return n;
});

// Dynamic Spatial Layout Processing
export const ALL_NODES = (() => {
  const nodes = [...POPULATED_NODES];
  const core = nodes.find(n => n.type === "core")!;
  core.x = 820;
  core.y = 450;

  // L1 Spread - large radius
  const l1Nodes = nodes.filter(n => n.level === 1 && n.type !== "core");
  const l1Radius = 600;
  l1Nodes.forEach((n, i) => {
    const angle = (Math.PI * 2 / l1Nodes.length) * i;
    n.x = core.x + Math.cos(angle) * l1Radius;
    n.y = core.y + Math.sin(angle) * l1Radius;
  });

  // L2 Subsystems spread globally around their parents facing outward
  const l2Nodes = nodes.filter(n => n.level === 2);
  const l2Radius = 240;
  l1Nodes.forEach(l1 => {
    const subs = l2Nodes.filter(n => n.parentId === l1.id);
    if (!subs.length) return;

    const angleToCore = Math.atan2(l1.y - core.y, l1.x - core.x);
    // Spread evenly across an outward 180 degree fan
    const spreadAngle = Math.PI * 1.2;
    const startAngle = angleToCore - spreadAngle / 2;
    const angleStep = subs.length > 1 ? spreadAngle / (subs.length - 1) : 0;

    subs.forEach((sub, i) => {
      const angle = subs.length === 1 ? angleToCore : startAngle + angleStep * i;
      sub.x = l1.x + Math.cos(angle) * l2Radius;
      sub.y = l1.y + Math.sin(angle) * l2Radius;
    });
  });

  // Layout explicitly static L3 nodes dynamically too
  const l3Nodes = nodes.filter(n => n.level === 3);
  const l3Radius = 150;
  l2Nodes.forEach(l2 => {
    const deps = l3Nodes.filter(n => n.parentId === l2.id);
    if (!deps.length) return;
    const l1 = l1Nodes.find(n => n.id === l2.parentId);
    const originX = l1 ? l1.x : core.x;
    const originY = l1 ? l1.y : core.y;

    const angleToParent = Math.atan2(l2.y - originY, l2.x - originX);
    const spreadAngle = Math.PI;
    const startAngle = angleToParent - spreadAngle / 2;
    const angleStep = deps.length > 1 ? spreadAngle / (deps.length - 1) : 0;

    deps.forEach((dep, i) => {
      const angle = deps.length === 1 ? angleToParent : startAngle + angleStep * i;
      dep.x = l2.x + Math.cos(angle) * l3Radius;
      dep.y = l2.y + Math.sin(angle) * l3Radius;
    });
  });

  // Force Directed Repulsion step for overlaps
  const iterations = 30;
  for (let iter = 0; iter < iterations; iter++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        if (a.type === "core" || b.type === "core") continue;

        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let minSpacing = 60;
        if (a.level === 1 || b.level === 1) minSpacing = 160;
        else if (a.level === 2 && b.level === 2) minSpacing = 120;

        if (dist > 0 && dist < minSpacing) {
          const overlap = minSpacing - dist;
          const force = (overlap / dist) * 0.4;

          a.x -= dx * force;
          a.y -= dy * force;
          b.x += dx * force;
          b.y += dy * force;
        }
      }
    }
  }

  return nodes;
})();

// Calculate edge strengths automatically
export const EDGES: SystemEdge[] = RAW_EDGES.map(e => ({
  ...e,
  strength: e.strength || (e.type === "primary" ? "strong" : "medium")
}));

export const NODE_MAP: Record<string, SystemNode> = Object.fromEntries(
  ALL_NODES.map((n) => [n.id, n])
);
