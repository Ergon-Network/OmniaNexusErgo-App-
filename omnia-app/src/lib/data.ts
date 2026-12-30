import type { DictKey } from "./i18n";

export type ViewId =
  | "feed"
  | "market"
  | "taxi"
  | "share"
  | "wallet"
  | "plans"
  | "bank"
  | "lend"
  | "insurance"
  | "ai"
  | "agent"
  | "games"
  | "nft"
  | "cameo"
  | "trade"
  | "reels"
  | "live"
  | "messages"
  | "dating"
  | "ergobate"
  | "groups"
  | "faith"
  | "discover"
  | "roadmap"
  | "education"
  | "music"
  | "create"
  | "profile"
  | "sponsors"
  | "safety"
  | "help"
  | "contact"
  | "devhub"
  | "settings";

export type NavGroup = "gSocial" | "gMarket" | "gMoney" | "gBuild" | "gWorld";

export const NAV: { id: ViewId; key: DictKey; group: NavGroup }[] = [
  { id: "feed", key: "feed", group: "gSocial" },
  { id: "reels", key: "reels", group: "gSocial" },
  { id: "live", key: "live", group: "gSocial" },
  { id: "messages", key: "messages", group: "gSocial" },
  { id: "groups", key: "groups", group: "gSocial" },
  { id: "dating", key: "dating", group: "gSocial" },
  { id: "music", key: "music", group: "gSocial" },
  { id: "market", key: "market", group: "gMarket" },
  { id: "share", key: "share", group: "gMarket" },
  { id: "taxi", key: "taxi", group: "gMarket" },
  { id: "cameo", key: "cameo", group: "gMarket" },
  { id: "wallet", key: "wallet", group: "gMoney" },
  { id: "bank", key: "bank", group: "gMoney" },
  { id: "lend", key: "lend", group: "gMoney" },
  { id: "trade", key: "trade", group: "gMoney" },
  { id: "insurance", key: "insurance", group: "gMoney" },
  { id: "plans", key: "plans", group: "gMoney" },
  { id: "ai", key: "ai", group: "gBuild" },
  { id: "agent", key: "agent", group: "gBuild" },
  { id: "games", key: "games", group: "gBuild" },
  { id: "nft", key: "nft", group: "gBuild" },
  { id: "education", key: "education", group: "gBuild" },
  { id: "create", key: "create", group: "gBuild" },
  { id: "faith", key: "faith", group: "gWorld" },
  { id: "discover", key: "discover", group: "gWorld" },
  { id: "roadmap", key: "roadmap", group: "gWorld" },
  { id: "profile", key: "profile", group: "gWorld" },
  { id: "ergobate", key: "ergobate", group: "gWorld" },
  { id: "sponsors", key: "sponsors", group: "gWorld" },
  { id: "safety", key: "safety", group: "gWorld" },
  { id: "help", key: "help", group: "gWorld" },
  { id: "contact", key: "contact", group: "gWorld" },
  { id: "devhub", key: "devhub", group: "gWorld" },
  { id: "settings", key: "settings", group: "gWorld" },
];

export const GROUPS: NavGroup[] = ["gSocial", "gMarket", "gMoney", "gBuild", "gWorld"];

export type Post = {
  id: string;
  name: string;
  handle: string;
  body: string;
  likes: number;
  liked: boolean;
  comments: { id: string; text: string }[];
  time: string;
  tag?: string;
  mine?: boolean;
};

export const SEED_POSTS: Post[] = [
  {
    id: "p-founder",
    name: "Ergo Kalamees",
    handle: "@ergo_kalamees",
    body: "I'm vs I'm; Omnia Nexus Ergo Network prototype founder and developer. Active now on X.",
    likes: 18,
    liked: false,
    comments: [],
    time: "just now",
    tag: "Plasmanaut",
  },
  {
    id: "p-alex",
    name: "Alex M.",
    handle: "@alexm",
    body: "Just listed a handmade leather wallet. Real item, ships from UK. Escrow on Ergo.",
    likes: 24,
    liked: false,
    comments: [{ id: "c1", text: "Is pickup in London still open?" }],
    time: "2h",
    tag: "Marketplace",
  },
  {
    id: "p-sam",
    name: "Sam K.",
    handle: "@samk",
    body: "Small batch of plants available. Pickup or local delivery. Also free cuttings on Share.",
    likes: 41,
    liked: false,
    comments: [],
    time: "5h",
  },
  {
    id: "p-maya",
    name: "Maya · Food Hero",
    handle: "@maya",
    body: "Bakery surplus listed on Share — bread and pastries until 9pm. 0.8 km away.",
    likes: 9,
    liked: false,
    comments: [],
    time: "20m",
    tag: "Share",
  },
];

export type Listing = {
  id: string;
  title: string;
  seller: string;
  handle: string;
  price: number;
  was?: number;
  category: string;
  hours: number;
  blurb: string;
  rating: string;
};

export const CATEGORIES = [
  "All",
  "Fashion",
  "Ergo merch",
  "Sports",
  "Ergonomic",
  "Food",
  "Home",
  "Electronics",
];

export const LISTINGS: Listing[] = [
  {
    id: "wallet",
    title: "Handmade leather wallet",
    seller: "Alex M.",
    handle: "@alexm",
    price: 1.2,
    was: 1.8,
    category: "Fashion",
    hours: 6,
    blurb: "Free local pickup or ship 2–4 days. Return 14 days. Real goods only.",
    rating: "4.9 · 128",
  },
  {
    id: "plants",
    title: "Plant cuttings & small pots",
    seller: "Sam K.",
    handle: "@samk",
    price: 0.4,
    category: "Home",
    hours: 14,
    blurb: "Local only. Free cuttings also on Charity / Share.",
    rating: "4.8 · 64",
  },
  {
    id: "tee",
    title: "Ergo logo heavyweight tee",
    seller: "Node Shop",
    handle: "@nodeshop",
    price: 2.5,
    category: "Ergo merch",
    hours: 36,
    blurb: "Community apparel, sizes S–XXL. Not financial advice. Ships folded.",
    rating: "4.9",
  },
  {
    id: "hoodie",
    title: "Ergonaut black hoodie",
    seller: "Node Shop",
    handle: "@nodeshop",
    price: 5.5,
    category: "Ergo merch",
    hours: 40,
    blurb: "Soft fleece, orange accent print. Real goods only.",
    rating: "4.9",
  },
  {
    id: "gloves",
    title: "Boxing gloves + hand wraps",
    seller: "Ring Ready",
    handle: "@ringready",
    price: 8,
    category: "Sports",
    hours: 20,
    blurb: "Training gear, 12–16 oz. UK shipping. Returns 14 days.",
    rating: "4.8 · 89",
  },
  {
    id: "rope",
    title: "Jump rope + focus pads",
    seller: "Ring Ready",
    handle: "@ringready",
    price: 3.2,
    category: "Sports",
    hours: 18,
    blurb: "Home training bundle.",
    rating: "4.7",
  },
  {
    id: "lumbar",
    title: "Lumbar cushion + wrist rest",
    seller: "Desk Lab",
    handle: "@desklab",
    price: 4.8,
    category: "Ergonomic",
    hours: 28,
    blurb: "For long coding or warehouse admin sessions.",
    rating: "4.7",
  },
  {
    id: "keys",
    title: "Split ergonomic keyboard",
    seller: "Desk Lab",
    handle: "@desklab",
    price: 18,
    category: "Ergonomic",
    hours: 30,
    blurb: "Wired, plug-and-play. Escrow available.",
    rating: "4.6",
  },
  {
    id: "coffee",
    title: "Organic coffee beans 1kg",
    seller: "Maya · Food Hero",
    handle: "@maya",
    price: 0.9,
    was: 1.4,
    category: "Food",
    hours: 10,
    blurb: "Deal of the day. Subscribe option is a prototype.",
    rating: "4.8",
  },
  {
    id: "cans",
    title: "Noise-cancelling headphones",
    seller: "Signal Audio",
    handle: "@signalaudio",
    price: 8.5,
    category: "Electronics",
    hours: 48,
    blurb: "In stock. Ships tomorrow. Escrow held until you confirm delivery.",
    rating: "4.7 · 2.1k",
  },
  {
    id: "cap",
    title: "Ergo orange cap",
    seller: "Node Shop",
    handle: "@nodeshop",
    price: 1.5,
    category: "Ergo merch",
    hours: 22,
    blurb: "Community colourway. Adjustable.",
    rating: "4.8",
  },
];

export type ShareItem = {
  id: string;
  title: string;
  who: string;
  km: string;
  note: string;
  kind: "food" | "household" | "borrow" | "wanted";
};

export const SHARE: ShareItem[] = [
  {
    id: "bread",
    title: "Bakery surplus — bread, pastries",
    who: "Maya · Food Hero",
    km: "0.8 km",
    note: "Pickup until 9pm. Allergen note in messages.",
    kind: "food",
  },
  {
    id: "books",
    title: "Books & kitchen tools",
    who: "Tom R.",
    km: "1.2 km",
    note: "Doorstep pickup this evening.",
    kind: "household",
  },
  {
    id: "drill",
    title: "Drill + ladder",
    who: "Neighbour bench",
    km: "2.0 km",
    note: "Borrow for the weekend. Return in 48h. Optional ERG deposit.",
    kind: "borrow",
  },
  {
    id: "tent",
    title: "Wanted: 2-person camping tent",
    who: "Local request",
    km: "this weekend",
    note: "Happy to tip in ERG or leave a review.",
    kind: "wanted",
  },
];

export const PAIRS = [
  { id: "ERG/USDT", name: "Ergo", price: 1.46, change: 2.4 },
  { id: "BTC/USDT", name: "Bitcoin", price: 64210, change: -0.8 },
  { id: "ETH/USDT", name: "Ethereum", price: 2488, change: 1.1 },
  { id: "SOL/USDT", name: "Solana", price: 142.2, change: 3.4 },
  { id: "ADA/USDT", name: "Cardano", price: 0.38, change: 0.6 },
  { id: "ICP/USDT", name: "Internet Computer", price: 8.9, change: -1.2 },
];

export const FAITH = [
  { id: "christian", title: "Christian", body: "Scripture, prayer, fellowship, and service. Local and global circles welcome." },
  { id: "jewish", title: "Jewish", body: "Torah, tradition, culture, and community — across denominations and practice levels." },
  { id: "muslim", title: "Muslim", body: "Faith, prayer, learning, and community support. Respect for diverse schools and cultures." },
  { id: "hindu", title: "Hindu", body: "Dharma, devotion, philosophy, and practice across traditions and languages." },
  { id: "buddhist", title: "Buddhist", body: "Practice, study, and sangha — from secular mindfulness to traditional paths." },
  { id: "sikh", title: "Sikh", body: "Seva, equality, and community. Shared learning and support." },
  { id: "bahai", title: "Baháʼí", body: "Unity, education, and service-oriented community spaces." },
  { id: "jain", title: "Jain", body: "Ahimsa, practice, and philosophical study." },
  { id: "shinto", title: "Shinto", body: "Kami, ritual, and cultural practice spaces." },
  { id: "pagan", title: "Pagan / Earth", body: "Nature-based and reconstructionist paths. Respectful exchange, no harassment." },
  { id: "spiritual", title: "Spiritual", body: "Open spiritual growth and non-denominational exploration." },
  { id: "lightworker", title: "Lightworkers", body: "Service, healing intention, and conscious community — grounded and practical." },
  { id: "starseed", title: "Starseeds", body: "Cosmic identity and mutual support without superiority claims." },
  { id: "gnostic", title: "Gnostic", body: "Inner knowledge traditions, texts, and contemplative discussion." },
  { id: "meditation", title: "Meditation", body: "Sit together, share techniques, and keep practice rooms quiet." },
  { id: "interfaith", title: "Interfaith", body: "Dialogue across traditions. Listen first. Build shared projects." },
  {
    id: "aliens",
    title: "Aliens / Races",
    body: "A respectful space for star-race lore and cosmic identity — no scams, no superiority claims. Points into Plasma Keys.",
  },
  {
    id: "plasma",
    title: "Plasma Keys",
    body: "Plasma Key Tarot, board-game paths, and the holographic origin book. Study the lore that sits with the Genesis NFT.",
  },
];

export const COURSES = [
  {
    id: "script",
    title: "ErgoScript fundamentals",
    level: "Beginner → intermediate",
    lessons: [
      "A box holds value and registers. Spending it means satisfying a script.",
      "Think in conditions, not account balances: who, when, and what data.",
      "Safe pattern: lock funds, release only on a clear completion proof.",
    ],
  },
  {
    id: "custody",
    title: "Self-custody",
    level: "Everyone",
    lessons: [
      "Seed phrase stays offline. No screenshot, no chat paste.",
      "Phishing copies the wallet UI. Check the domain before you sign.",
      "Ergo is eUTXO. Your boxes are yours — the app should never hold the key.",
    ],
  },
  {
    id: "creator",
    title: "Creator & AI tools",
    level: "Plasmanauts",
    lessons: [
      "Label every AI output. Agents propose. You approve.",
      "One Shout is a short teaching video, not only a birthday clip.",
      "Ship a small live before you plan a series.",
    ],
  },
  {
    id: "safety",
    title: "Safety & real-world skills",
    level: "Practical",
    lessons: [
      "Name the hazard before you start the task.",
      "PPE and a written check beat a brave guess.",
      "Zero incidents is a practice, not a slogan.",
    ],
  },
];

export const QUIZ = [
  {
    q: "Where should high-value outcomes settle in this network?",
    a: ["Solana only", "ErgoScript", "A company database"],
    correct: 1,
  },
  {
    q: "What is a Plasmanaut’s door?",
    a: ["Buying a specific NFT", "Contribution", "A paid badge only"],
    correct: 1,
  },
  {
    q: "Who approves an agent action?",
    a: ["The agent, silently", "You", "A random live viewer"],
    correct: 1,
  },
];

export const PHASES = [
  {
    id: "p0",
    title: "Phase 0 — Visual prototype",
    now: true,
    items: [
      "Modules mapped: social, market, money, rides, learning",
      "Plasmanauts activation and badge checklist",
      "No real funds at risk inside this app",
    ],
  },
  {
    id: "p1",
    title: "Phase 1 — Spec",
    items: [
      "ErgoScript specs: escrow, donation memo, ride completion, shoutout delivery",
      "Box layouts and spending conditions",
      "Threat model: griefing, fee edges, misuse",
      "Public review with Ergo and Plasmanaut channels",
    ],
  },
  {
    id: "p2",
    title: "Phase 2 — Testnet",
    items: [
      "Nautilus (or a supported wallet) on Ergo testnet",
      "Deploy test contracts with faucet tokens only",
      "Connect: read address, sign a test transaction",
      "Record test vectors and failure cases",
    ],
  },
  {
    id: "p3",
    title: "Phase 3 — Soft connections",
    items: [
      "Mainnet read-only balance and explorer links",
      "Optional user-initiated tip to a published address",
      "No custody of keys in the web app",
      "Status page and monitoring",
    ],
  },
  {
    id: "p4",
    title: "Phase 4 — Bridged rails",
    items: [
      "Rosen-style bridges for BTC and others when live",
      "Fiat on-ramps stay an on-ramp, not the authority",
      "Solana for speed, Cardano as eUTXO peer, ICP for cloud",
      "Complex rules still prefer ErgoScript",
    ],
  },
];

export const PLANS = [
  {
    id: "free" as const,
    name: "Free",
    price: 0,
    note: "Explore the network",
    perks: ["Home, Discover, Education", "Browse the market", "Wallet view and Share", "Limited Ergon AI"],
  },
  {
    id: "plus" as const,
    name: "Plus",
    price: 3,
    note: "About £6 / month",
    perks: ["More AI text runs", "Sale clocks on extra listings", "Basic One Shout tools", "Lower fee on small sales"],
  },
  {
    id: "premium" as const,
    name: "Premium",
    price: 12,
    note: "About £24 / month",
    perks: ["Full AI tool desk", "Radio and shout priority", "Lower trade fees", "Verified seller path"],
  },
  {
    id: "elite" as const,
    name: "Elite",
    price: 40,
    note: "About £80 / month",
    perks: ["Highest AI limits", "Lowest market and ride fees", "Up to 5 team seats", "Agent hooks"],
  },
];

export const DRIVERS = [
  { id: "alexd", name: "Alex D.", meta: "2.1 km · 4.9 · EV · 3 min", fare: 0.9 },
  { id: "samr", name: "Sam R.", meta: "3.4 km · 4.8 · Sedan · 6 min", fare: 1.2 },
];

export const DATING = [
  {
    id: "luna",
    name: "luna.ergo",
    age: 28,
    meta: "London · 3 km · Builder",
    bio: "Self-custody, long walks, live music. Open to a video call or coffee.",
    verified: true,
  },
  {
    id: "kai",
    name: "kai.sigma",
    age: 34,
    meta: "Remote · Miner · Concerts",
    bio: "Night shifts and weekend shows. Looking for someone who reads the contract.",
    verified: false,
  },
  {
    id: "nova",
    name: "nova_ai",
    age: 0,
    meta: "Assistant · Not a human match",
    bio: "AI agents are labelled. They cannot appear as human dating profiles.",
    verified: false,
    ai: true,
  },
];

export const REELS = [
  { id: "r1", user: "@sigma.clips", title: "15s · ErgoScript escrow demo", likes: 3100 },
  { id: "r2", user: "@maya.food", title: "Surplus bread run before 9pm", likes: 860 },
  { id: "r3", user: "@nodeshop", title: "Tee drop, folded, real fabric", likes: 420 },
];

export const GROUPS_LIST = [
  {
    id: "hq",
    title: "Plasmanauts HQ",
    body: "Social, lives, market, marketing, multi-chain build, and AI. Contribution is the door.",
  },
  {
    id: "builders",
    title: "Ergo Builders",
    body: "Learn ErgoScript, review contracts, ship features.",
  },
  {
    id: "study",
    title: "Plasma Study Circle",
    body: "Discussion and learning. Display name inside the group can differ from your main profile.",
  },
  {
    id: "sports",
    title: "Sports groups",
    body: "Boxing, running, gym, football. Find partners and post sessions.",
  },
  {
    id: "poker",
    title: "Poker practice tables",
    body: "Nicknames allowed. Tournament identity can stay separate from the main profile.",
  },
];

export const CHECKS = [
  { id: "post", label: "Post or go live" },
  { id: "market", label: "Help the market or Share" },
  { id: "shout", label: "One Shout, education, or a marketing push" },
  { id: "build", label: "Build or document on Ergo or another chain" },
  { id: "ai", label: "Ship or run an AI agent / prompt" },
] as const;

export type CheckId = (typeof CHECKS)[number]["id"];

export function round2(n: number) {
  return Math.round(n * 100) / 100;
}

export function fmt(n: number, mode: "ERG" | "ERG+GBP" | "ERG+USD") {
  const erg = `${n.toFixed(2)} ERG`;
  if (mode === "ERG+GBP") return `${erg} · £${(n * 2).toFixed(2)}`;
  if (mode === "ERG+USD") return `${erg} · $${(n * 2.5).toFixed(2)}`;
  return erg;
}

export function aiReply(q: string) {
  const s = q.toLowerCase();
  const lead = "Ergon AI · labelled prototype guide. ";
  if (s.includes("escrow"))
    return lead + "Escrow here means an ErgoScript box: funds lock until a completion condition (delivery, ride end, video delivered) is met. This screen only simulates the lock.";
  if (s.includes("plasma"))
    return lead + "Plasmanauts bring Omnia Nexus alive — social, lives, market, marketing, multi-chain build, and AI. Ergonauts secure the chain. Sigmanauts work the value layer. Contribution is the door.";
  if (s.includes("ride") || s.includes("taxi"))
    return lead + "Rides are peer-to-peer. Optional escrow locks the fare and releases it when the trip completes. The network fee is small on purpose — not a 25–30% cut.";
  if (s.includes("solana") || s.includes("cardano") || s.includes("icp"))
    return lead + "Ergo is the security root. Solana is the speed layer (poker, live, micropayments). Cardano is an eUTXO peer. ICP is the decentralized cloud for frontend and agents. High-value outcomes settle back under ErgoScript.";
  if (s.includes("mainnet") || s.includes("roadmap"))
    return lead + "This is phase 0: a visual prototype. No mainnet value until contracts are specified, tested, and reviewed. See Roadmap.";
  if (s.includes("fee") || s.includes("plan"))
    return lead + "Free to explore. Plus 3 ERG, Premium 12, Elite 40 per month in this prototype. Fees fund the network; they are starter numbers, not a promise.";
  if (s.includes("dating") || s.includes("21") || s.includes("bot"))
    return lead + "Main profiles are real people. AI must stay labelled and cannot pose as a human match. Ergobate is 21+ with an age gate. No bots.";
  if (s.includes("script") || s.includes("box"))
    return lead + "ErgoScript spends boxes when conditions hold. Start with Education → ErgoScript fundamentals, then write the condition in words before you write the contract.";
  return (
    lead +
    "I can walk through escrow, Plasmanauts, rides, chains, plans, or the roadmap. Ask a specific builder question — I will not pretend to move real funds."
  );
}

export function hashHue(seed: string) {
  let h = 0;
  for (const c of seed) h = (h * 33 + c.charCodeAt(0)) >>> 0;
  return h;
}

export function series(pair: string) {
  let h = hashHue(pair);
  const pts: number[] = [];
  let v = 46;
  for (let i = 0; i < 28; i++) {
    h = (h * 1664525 + 1013904223) >>> 0;
    v = Math.max(10, Math.min(78, v + ((h % 11) - 5)));
    pts.push(v);
  }
  return pts;
}

export const CITIES = [
  { city: "London", tz: "Europe/London" },
  { city: "New York", tz: "America/New_York" },
  { city: "Tokyo", tz: "Asia/Tokyo" },
  { city: "Tallinn", tz: "Europe/Tallinn" },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "UTC", tz: "UTC" },
];
