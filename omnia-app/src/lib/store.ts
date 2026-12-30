import { create } from "zustand";
import {
  SEED_POSTS,
  SHARE,
  round2,
  type CheckId,
  type Listing,
  type Post,
  type ShareItem,
  type ViewId,
} from "./data";
import type { Lang } from "./i18n";

export type PlanId = "free" | "plus" | "premium" | "elite";
export type CurrencyMode = "ERG" | "ERG+GBP" | "ERG+USD";

export type Thread = {
  id: string;
  name: string;
  lines: { id: string; from: "me" | "them"; text: string }[];
};

export type Settings = {
  motion: boolean;
  compact: boolean;
  hour12: boolean;
  weekStart: "mon" | "sun";
  currency: CurrencyMode;
  payAsset: "ERG" | "SigUSD" | "USDT";
  testnet: boolean;
  online: boolean;
  receipts: boolean;
  aiSuggest: boolean;
  adultLock: boolean;
  notifSales: boolean;
  notifMsg: boolean;
  notifLive: boolean;
};

const defaultSettings: Settings = {
  motion: true,
  compact: false,
  hour12: false,
  weekStart: "mon",
  currency: "ERG+GBP",
  payAsset: "ERG",
  testnet: true,
  online: true,
  receipts: true,
  aiSuggest: true,
  adultLock: false,
  notifSales: true,
  notifMsg: true,
  notifLive: true,
};

type Order = { id: string; pair: string; side: "Buy" | "Sell"; amount: number; price: number };

type Persist = {
  erg: number;
  bank: number;
  plan: PlanId;
  lang: Lang;
  posts: Post[];
  extraListings: Listing[];
  cart: string[];
  saved: string[];
  shareExtra: ShareItem[];
  claimedShare: string[];
  threads: Thread[];
  nftBid: number;
  myBid: number;
  orders: Order[];
  supplied: number;
  borrowed: number;
  donations: { id: string; asset: string; amount: number; memo: string }[];
  tracks: { id: string; title: string; note: string }[];
  joined: string[];
  faithJoined: string[];
  checks: Record<CheckId, boolean>;
  badge: boolean;
  ageOk: boolean;
  driver: boolean;
  policy: string | null;
  claim: string | null;
  likes: string[];
  passes: string[];
  registered: string[];
  shouts: { id: string; brief: string }[];
  aiLog: { role: "you" | "ai"; text: string }[];
  settings: Settings;
  readPhases: string[];
  quizScore: number | null;
  contacts: number;
};

const KEY = "ergon-network-v1";

const seedThreads: Thread[] = [
  {
    id: "maya",
    name: "Maya · Food Hero",
    lines: [{ id: "m1", from: "them", text: "Pastries are by the side door until 9. Take a bag." }],
  },
  {
    id: "alex",
    name: "Alex M.",
    lines: [{ id: "a1", from: "them", text: "Leather wallet is ready for pickup in Hackney." }],
  },
  {
    id: "hq",
    name: "Plasmanauts HQ",
    lines: [{ id: "h1", from: "them", text: "Checklist is on your profile. Ship something this week." }],
  },
];

function blank(): Persist {
  return {
    erg: 12.45,
    bank: 8.2,
    plan: "free",
    lang: "en",
    posts: SEED_POSTS,
    extraListings: [],
    cart: [],
    saved: [],
    shareExtra: [],
    claimedShare: [],
    threads: seedThreads,
    nftBid: 8.5,
    myBid: 0,
    orders: [],
    supplied: 0,
    borrowed: 0,
    donations: [],
    tracks: [{ id: "t0", title: "Plasma ambient sketch", note: "Community mix · demo" }],
    joined: [],
    faithJoined: [],
    checks: { post: false, market: false, shout: false, build: false, ai: false },
    badge: false,
    ageOk: false,
    driver: false,
    policy: null,
    claim: null,
    likes: [],
    passes: [],
    registered: [],
    shouts: [],
    aiLog: [
      {
        role: "ai",
        text: "Ergon AI · labelled prototype guide. Ask about escrow, chains, rides, Plasmanauts, or the roadmap. I do not move real funds.",
      },
    ],
    settings: defaultSettings,
    readPhases: [],
    quizScore: null,
    contacts: 0,
  };
}

function load(): Persist | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Persist>;
    return { ...blank(), ...parsed, settings: { ...defaultSettings, ...parsed.settings } };
  } catch {
    return null;
  }
}

export type State = Persist & {
  hydrated: boolean;
  view: ViewId;
  drawer: boolean;
  toast: string | null;
  threadId: string;
  ride: { pickup: string; dest: string; status: string; driver: string; fare: number } | null;
  hydrate: () => void;
  save: () => void;
  ping: (msg: string) => void;
  go: (view: ViewId) => void;
  setDrawer: (open: boolean) => void;
  setLang: (lang: Lang) => void;
  patchSettings: (p: Partial<Settings>) => void;
  likePost: (id: string) => void;
  commentPost: (id: string, text: string) => void;
  tipPost: (id: string) => void;
  addPost: (body: string, tag?: string) => void;
  toggleSave: (id: string) => void;
  toggleCart: (id: string) => void;
  checkout: (total: number) => boolean;
  addListing: (title: string, price: number, category: string) => void;
  addShare: (title: string, kind: ShareItem["kind"]) => void;
  claimShare: (id: string) => void;
  send: (amount: number, to: string) => boolean;
  moveBank: (amount: number, dir: "toBank" | "toWallet") => boolean;
  setPlan: (plan: PlanId, price: number) => void;
  supply: (amount: number) => boolean;
  borrow: (amount: number) => boolean;
  repay: (amount: number) => boolean;
  donate: (asset: string, amount: number, memo: string) => boolean;
  placeOrder: (order: Omit<Order, "id">) => void;
  closeOrders: () => void;
  bid: (amount: number) => boolean;
  buyPolicy: (name: string, price: number) => boolean;
  fileClaim: (text: string) => void;
  joinGroup: (id: string) => void;
  joinFaith: (id: string) => void;
  toggleCheck: (id: CheckId) => void;
  markCheck: (id: CheckId) => void;
  claimBadge: () => void;
  setAge: (ok: boolean) => void;
  setDriver: (on: boolean) => void;
  setRide: (ride: State["ride"]) => void;
  payRide: () => boolean;
  sendMsg: (text: string) => void;
  openThread: (id: string) => void;
  swipe: (id: string, like: boolean) => void;
  registerGame: (id: string, cost: number) => boolean;
  adjustErg: (delta: number) => boolean;
  bookShout: (brief: string) => boolean;
  ask: (q: string) => void;
  addTrack: (title: string, note: string) => void;
  markPhase: (id: string) => void;
  setQuiz: (score: number) => void;
  sendContact: () => void;
  resetAll: () => void;
};

export const useErgon = create<State>((set, get) => ({
  ...blank(),
  hydrated: false,
  view: "feed",
  drawer: false,
  toast: null,
  threadId: "hq",
  ride: null,

  hydrate: () => {
    const saved = load();
    if (saved) set({ ...saved, hydrated: true });
    else set({ hydrated: true });
  },
  save: () => {
    const s = get();
    const slice: Persist = {
      erg: s.erg,
      bank: s.bank,
      plan: s.plan,
      lang: s.lang,
      posts: s.posts,
      extraListings: s.extraListings,
      cart: s.cart,
      saved: s.saved,
      shareExtra: s.shareExtra,
      claimedShare: s.claimedShare,
      threads: s.threads,
      nftBid: s.nftBid,
      myBid: s.myBid,
      orders: s.orders,
      supplied: s.supplied,
      borrowed: s.borrowed,
      donations: s.donations,
      tracks: s.tracks,
      joined: s.joined,
      faithJoined: s.faithJoined,
      checks: s.checks,
      badge: s.badge,
      ageOk: s.ageOk,
      driver: s.driver,
      policy: s.policy,
      claim: s.claim,
      likes: s.likes,
      passes: s.passes,
      registered: s.registered,
      shouts: s.shouts,
      aiLog: s.aiLog.slice(-24),
      settings: s.settings,
      readPhases: s.readPhases,
      quizScore: s.quizScore,
      contacts: s.contacts,
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(slice));
    } catch {
      /* ignore quota */
    }
  },
  ping: (msg) => {
    set({ toast: msg });
    window.setTimeout(() => {
      if (get().toast === msg) set({ toast: null });
    }, 2400);
  },
  go: (view) => {
    set({ view, drawer: false });
    if (typeof window !== "undefined") window.scrollTo(0, 0);
  },
  setDrawer: (drawer) => set({ drawer }),
  setLang: (lang) => {
    set({ lang });
    get().save();
  },
  patchSettings: (p) => {
    set({ settings: { ...get().settings, ...p } });
    get().save();
  },
  likePost: (id) => {
    set({
      posts: get().posts.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p,
      ),
    });
    get().save();
  },
  commentPost: (id, text) => {
    const clean = text.trim();
    if (!clean) return;
    set({
      posts: get().posts.map((p) =>
        p.id === id ? { ...p, comments: [...p.comments, { id: rid(), text: clean }] } : p,
      ),
    });
    get().save();
    get().ping("Comment posted");
  },
  tipPost: (id) => {
    if (get().erg < 0.2) return get().ping("Not enough ERG");
    set({
      erg: round2(get().erg - 0.2),
      posts: get().posts.map((p) => (p.id === id ? { ...p, likes: p.likes + 1, liked: true } : p)),
    });
    get().save();
    get().ping("Tipped 0.20 ERG");
  },
  addPost: (body, tag) => {
    const clean = body.trim();
    if (!clean) return;
    const post: Post = {
      id: rid(),
      name: "Ergo Kalamees",
      handle: "@ergo_kalamees",
      body: clean,
      likes: 0,
      liked: false,
      comments: [],
      time: "just now",
      tag,
      mine: true,
    };
    set({
      posts: [post, ...get().posts],
      checks: { ...get().checks, post: true },
    });
    get().save();
    get().ping("Posted to the feed");
    get().go("feed");
  },
  toggleSave: (id) => {
    const saved = get().saved.includes(id) ? get().saved.filter((x) => x !== id) : [...get().saved, id];
    set({ saved });
    get().save();
  },
  toggleCart: (id) => {
    const cart = get().cart.includes(id) ? get().cart.filter((x) => x !== id) : [...get().cart, id];
    set({ cart });
    get().save();
    get().ping(cart.includes(id) ? "Added to cart" : "Removed");
  },
  checkout: (total) => {
    if (get().cart.length === 0) return false;
    if (get().erg < total) {
      get().ping("Not enough ERG for escrow");
      return false;
    }
    set({
      erg: round2(get().erg - total),
      cart: [],
      checks: { ...get().checks, market: true },
    });
    get().save();
    get().ping(`Escrow locked ${total.toFixed(2)} ERG`);
    return true;
  },
  addListing: (title, price, category) => {
    const item: Listing = {
      id: rid(),
      title: title.trim() || "Untitled item",
      seller: "Ergo Kalamees",
      handle: "@ergo_kalamees",
      price: round2(price),
      category,
      hours: 24,
      blurb: "Your listing. Real goods only. Escrow optional.",
      rating: "new",
    };
    set({
      extraListings: [item, ...get().extraListings],
      checks: { ...get().checks, market: true },
    });
    get().save();
    get().ping("Listing is live");
    get().go("market");
  },
  addShare: (title, kind) => {
    const item: ShareItem = {
      id: rid(),
      title: title.trim() || "Free item",
      who: "You",
      km: "nearby",
      note: "Posted from Create. Pure share — no sale required.",
      kind,
    };
    set({
      shareExtra: [item, ...get().shareExtra],
      checks: { ...get().checks, market: true },
    });
    get().save();
    get().ping("Shared with neighbours");
    get().go("share");
  },
  claimShare: (id) => {
    if (get().claimedShare.includes(id)) return;
    set({ claimedShare: [...get().claimedShare, id] });
    get().save();
    get().ping("Request sent");
  },
  send: (amount, to) => {
    if (!to.trim() || amount <= 0) return false;
    if (get().erg < amount) {
      get().ping("Not enough ERG");
      return false;
    }
    set({ erg: round2(get().erg - amount) });
    get().save();
    get().ping(`Sent ${amount.toFixed(2)} ERG`);
    return true;
  },
  moveBank: (amount, dir) => {
    if (amount <= 0) return false;
    const s = get();
    if (dir === "toBank" && s.erg < amount) {
      get().ping("Not enough in wallet");
      return false;
    }
    if (dir === "toWallet" && s.bank < amount) {
      get().ping("Not enough in bank");
      return false;
    }
    set(
      dir === "toBank"
        ? { erg: round2(s.erg - amount), bank: round2(s.bank + amount) }
        : { erg: round2(s.erg + amount), bank: round2(s.bank - amount) },
    );
    get().save();
    get().ping(dir === "toBank" ? "Moved to Ergo Bank" : "Moved to wallet");
    return true;
  },
  setPlan: (plan, price) => {
    if (get().plan === plan) {
      get().ping("Already on this plan");
      return;
    }
    if (price > 0 && get().erg < price) {
      get().ping("Not enough ERG for this month");
      return;
    }
    set({ plan, erg: round2(get().erg - price) });
    get().save();
    get().ping(price ? `Plan active · ${price} ERG` : "Back on Free");
  },
  supply: (amount) => {
    if (amount <= 0 || get().erg < amount) {
      get().ping("Not enough ERG to supply");
      return false;
    }
    set({ erg: round2(get().erg - amount), supplied: round2(get().supplied + amount) });
    get().save();
    get().ping("Supplied to the lending shell");
    return true;
  },
  borrow: (amount) => {
    const room = round2(get().supplied * 0.5 - get().borrowed);
    if (amount <= 0 || amount > room) {
      get().ping(room <= 0 ? "Supply first — borrow cap is 50%" : `Max borrow ${room.toFixed(2)} ERG`);
      return false;
    }
    set({ borrowed: round2(get().borrowed + amount), erg: round2(get().erg + amount) });
    get().save();
    get().ping("Borrowed into wallet");
    return true;
  },
  repay: (amount) => {
    const pay = Math.min(amount, get().borrowed);
    if (pay <= 0 || get().erg < pay) {
      get().ping("Nothing to repay or not enough ERG");
      return false;
    }
    set({ erg: round2(get().erg - pay), borrowed: round2(get().borrowed - pay) });
    get().save();
    get().ping("Repaid");
    return true;
  },
  donate: (asset, amount, memo) => {
    if (asset === "ERG") {
      if (amount <= 0 || get().erg < amount) {
        get().ping("Not enough ERG");
        return false;
      }
      set({ erg: round2(get().erg - amount) });
    }
    set({
      donations: [{ id: rid(), asset, amount, memo: memo.trim() || "For the network" }, ...get().donations],
    });
    get().save();
    get().ping(asset === "ERG" ? "Donation sent" : `Pledged in ${asset} (rail demo)`);
    return true;
  },
  placeOrder: (order) => {
    set({ orders: [{ ...order, id: rid() }, ...get().orders] });
    get().save();
    get().ping(`${order.side} ticket saved · demo`);
  },
  closeOrders: () => {
    set({ orders: [] });
    get().save();
    get().ping("Positions closed");
  },
  bid: (amount) => {
    if (amount <= get().nftBid) {
      get().ping("Bid must beat the current price");
      return false;
    }
    const due = round2(amount - get().myBid);
    if (get().erg < due) {
      get().ping("Not enough ERG");
      return false;
    }
    set({ erg: round2(get().erg - due), nftBid: amount, myBid: amount });
    get().save();
    get().ping("Bid placed");
    return true;
  },
  buyPolicy: (name, price) => {
    if (get().erg < price) {
      get().ping("Not enough ERG");
      return false;
    }
    set({ erg: round2(get().erg - price), policy: name });
    get().save();
    get().ping(`${name} cover active`);
    return true;
  },
  fileClaim: (text) => {
    if (!get().policy) {
      get().ping("Buy cover first");
      return;
    }
    set({ claim: text.trim() || "Event described" });
    get().save();
    get().ping("Claim filed · awaiting evidence hash");
  },
  joinGroup: (id) => {
    if (get().joined.includes(id)) return;
    set({ joined: [...get().joined, id] });
    get().save();
    get().ping("Joined");
  },
  joinFaith: (id) => {
    if (get().faithJoined.includes(id)) return;
    set({ faithJoined: [...get().faithJoined, id] });
    get().save();
    get().ping("You're in the room");
  },
  toggleCheck: (id) => {
    set({ checks: { ...get().checks, [id]: !get().checks[id] } });
    get().save();
  },
  markCheck: (id) => {
    if (get().checks[id]) return;
    set({ checks: { ...get().checks, [id]: true } });
    get().save();
  },
  claimBadge: () => {
    const done = Object.values(get().checks).filter(Boolean).length;
    if (done < 4) {
      get().ping("Need 4 of 5 checks");
      return;
    }
    set({ badge: true });
    get().save();
    get().ping("Plasmanaut badge claimed");
  },
  setAge: (ageOk) => {
    set({ ageOk });
    get().save();
  },
  setDriver: (driver) => {
    set({ driver });
    get().save();
    get().ping(driver ? "Driver mode on" : "Driver mode off");
  },
  setRide: (ride) => set({ ride }),
  payRide: () => {
    const ride = get().ride;
    if (!ride || ride.status !== "accepted") return false;
    if (get().erg < ride.fare) {
      get().ping("Not enough ERG");
      return false;
    }
    set({
      erg: round2(get().erg - ride.fare),
      ride: { ...ride, status: "done" },
    });
    get().save();
    get().ping("Fare released to driver");
    return true;
  },
  openThread: (threadId) => set({ threadId, view: "messages", drawer: false }),
  sendMsg: (text) => {
    const clean = text.trim();
    if (!clean) return;
    const id = get().threadId;
    const reply =
      id === "hq"
        ? "Noted. Ship it in public — the feed is the front door."
        : id === "maya"
          ? "See you at the door. Leave a rating after pickup."
          : "Got it. Escrow can hold it until you confirm.";
    set({
      threads: get().threads.map((th) =>
        th.id === id ? { ...th, lines: [...th.lines, { id: rid(), from: "me", text: clean }] } : th,
      ),
    });
    get().save();
    window.setTimeout(() => {
      set({
        threads: get().threads.map((th) =>
          th.id === id ? { ...th, lines: [...th.lines, { id: rid(), from: "them", text: reply }] } : th,
        ),
      });
      get().save();
    }, 700);
  },
  swipe: (id, like) => {
    if (like) set({ likes: [...get().likes, id] });
    else set({ passes: [...get().passes, id] });
    get().save();
    get().ping(like ? "Like saved" : "Passed");
  },
  registerGame: (id, cost) => {
    if (get().registered.includes(id)) {
      get().ping("Already registered");
      return false;
    }
    if (cost > 0 && get().erg < cost) {
      get().ping("Not enough ERG");
      return false;
    }
    set({
      registered: [...get().registered, id],
      erg: round2(get().erg - cost),
    });
    get().save();
    get().ping(cost ? "Buy-in locked in escrow" : "Freeroll seat saved");
    return true;
  },
  adjustErg: (delta) => {
    const next = round2(get().erg + delta);
    if (next < 0) {
      get().ping("Not enough ERG");
      return false;
    }
    set({ erg: next });
    get().save();
    return true;
  },
  bookShout: (brief) => {
    const price = 12;
    if (!brief.trim()) return false;
    if (get().erg < price) {
      get().ping("One Shout is 12 ERG");
      return false;
    }
    set({
      erg: round2(get().erg - price),
      shouts: [{ id: rid(), brief: brief.trim() }, ...get().shouts],
      checks: { ...get().checks, shout: true },
    });
    get().save();
    get().ping("Shout booked · escrow until delivery");
    return true;
  },
  ask: (q) => {
    const clean = q.trim();
    if (!clean) return;
    const { aiReply } = requireReply();
    set({
      aiLog: [...get().aiLog, { role: "you", text: clean }, { role: "ai", text: aiReply(clean) }],
      checks: { ...get().checks, ai: true },
    });
    get().save();
  },
  addTrack: (title, note) => {
    if (!title.trim() && !note.trim()) return;
    set({
      tracks: [{ id: rid(), title: title.trim() || "Untitled", note: note.trim() || "Shared link" }, ...get().tracks],
    });
    get().save();
    get().ping("On the music feed");
  },
  markPhase: (id) => {
    const readPhases = get().readPhases.includes(id)
      ? get().readPhases.filter((x) => x !== id)
      : [...get().readPhases, id];
    set({ readPhases, checks: { ...get().checks, build: true } });
    get().save();
  },
  setQuiz: (quizScore) => {
    set({ quizScore, checks: { ...get().checks, build: true } });
    get().save();
  },
  sendContact: () => {
    set({ contacts: get().contacts + 1 });
    get().save();
    get().ping("Message kept on this device");
  },
  resetAll: () => {
    const fresh = blank();
    set({ ...fresh, view: "settings", toast: "Settings reset" });
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  },
}));

function rid() {
  return Math.random().toString(36).slice(2, 9);
}

function requireReply() {
  return { aiReply: (q: string) => importAnswer(q) };
}

function importAnswer(q: string) {
  const s = q.toLowerCase();
  const lead = "Ergon AI · labelled prototype guide. ";
  if (s.includes("escrow"))
    return lead + "Escrow is an ErgoScript box: value stays locked until delivery, the ride, or the video is confirmed. This app only simulates that lock in your balance.";
  if (s.includes("plasma") || s.includes("ergonaut") || s.includes("sigma"))
    return lead + "Ergonauts secure the chain. Sigmanauts work the value layer. Plasmanauts make Omnia Nexus lived — social, market, lives, marketing, multi-chain build, and AI. Contribution is the door. NFTs are optional.";
  if (s.includes("ride") || s.includes("taxi") || s.includes("uber"))
    return lead + "Book like a ride app. A verified driver accepts. Optional escrow releases the fare when the trip ends. Drivers keep most of it.";
  if (s.includes("sol") || s.includes("cardano") || s.includes("ada") || s.includes("icp") || s.includes("bitcoin"))
    return lead + "Ergo is the root. Solana is speed. Cardano is an eUTXO peer. ICP hosts frontend and agents. Bitcoin arrives through bridges when they are live. High-value rules settle in ErgoScript.";
  if (s.includes("mainnet") || s.includes("roadmap") || s.includes("testnet"))
    return lead + "Phase 0 is this prototype. Spec, then testnet, then read-only mainnet, then bridges. No real funds until contracts are reviewed.";
  if (s.includes("plan") || s.includes("fee") || s.includes("plus") || s.includes("elite"))
    return lead + "Free, Plus 3 ERG, Premium 12, Elite 40 per month. Numbers are starters so the fee pool can be discussed in public.";
  if (s.includes("date") || s.includes("21") || s.includes("bot") || s.includes("ai"))
    return lead + "Dating is for verified people. AI stays labelled and is not a human match. Ergobate is 21+ and stays behind the age gate. Agents propose; you approve.";
  if (s.includes("script") || s.includes("box") || s.includes("contract"))
    return lead + "Write the condition in a sentence first: who can spend, when, and what proof. Then map it to a box. Education has the short module.";
  if (s.includes("share") || s.includes("olio") || s.includes("food"))
    return lead + "Share is Olio-style: free surplus, borrow, wanted. Marketplace is for paid real goods. Keep them separate.";
  return lead + "Try escrow, Plasmanauts, taxi, chains, plans, dating rules, or ErgoScript. I will stay labelled and I will not invent a transaction.";
}
