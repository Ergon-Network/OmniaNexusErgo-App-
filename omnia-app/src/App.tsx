import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  FAITH,
  LISTINGS,
  NAV,
  PHASES,
  SHARE,
  type ViewId,
} from "./lib/data";
import { LANGS, t, type DictKey } from "./lib/i18n";
import { useErgon, type PlanId } from "./lib/store";

const BOTTOM: ViewId[] = ["feed", "market", "create", "wallet", "profile"];

export default function App() {
  const s = useErgon();
  useEffect(() => {
    s.hydrate();
  }, []);

  if (!s.hydrated) {
    return (
      <div className="app" style={{ placeContent: "center", textAlign: "center", padding: "2rem" }}>
        <p className="muted">Loading Omnia Nexus Ergo…</p>
      </div>
    );
  }

  const title = t(s.lang, (NAV.find((n) => n.id === s.view)?.key ?? "feed") as DictKey);

  return (
    <div className="app">
      <header className="top">
        <button type="button" className="icon-btn" aria-label="Menu" onClick={() => s.setDrawer(true)}>
          ☰
        </button>
        <h1>{title}</h1>
        <span className="badge">{s.erg.toFixed(2)} ERG</span>
      </header>

      {s.drawer && (
        <div className="nav-drawer" onClick={() => s.setDrawer(false)}>
          <div className="nav-panel" onClick={(e) => e.stopPropagation()}>
            <div className="row" style={{ marginBottom: "0.5rem" }}>
              <strong>Omnia Nexus Ergo</strong>
            </div>
            <p className="muted" style={{ margin: "0 0.35rem 0.75rem", fontSize: "0.78rem" }}>
              Ergo-first prototype · not mainnet
            </p>
            {(["gSocial", "gMarket", "gMoney", "gBuild", "gWorld"] as const).map((g) => (
              <div key={g}>
                <h3>{t(s.lang, g)}</h3>
                {NAV.filter((n) => n.group === g).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className={`nav-item${s.view === n.id ? " active" : ""}`}
                    onClick={() => s.go(n.id)}
                  >
                    {t(s.lang, n.key)}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      <main className="main">
        <View />
      </main>

      <nav className="bottom">
        {BOTTOM.map((id) =>
          id === "create" ? (
            <button key={id} type="button" className="fab" onClick={() => s.go("create")}>
              +
            </button>
          ) : (
            <button key={id} type="button" className={s.view === id ? "on" : ""} onClick={() => s.go(id)}>
              <span>{id === "feed" ? "🏠" : id === "market" ? "🛒" : id === "wallet" ? "💳" : "👤"}</span>
              {t(s.lang, id as DictKey)}
            </button>
          ),
        )}
      </nav>

      {s.toast && <div className="toast">{s.toast}</div>}
    </div>
  );
}

function View() {
  const view = useErgon((x) => x.view);
  switch (view) {
    case "feed":
      return <Feed />;
    case "market":
      return <Market />;
    case "wallet":
      return <Wallet />;
    case "plans":
      return <Plans />;
    case "create":
      return <Create />;
    case "profile":
      return <Profile />;
    case "ai":
      return <Ai />;
    case "trade":
      return <Trade />;
    case "messages":
      return <Messages />;
    case "groups":
      return <Groups />;
    case "share":
      return <Share />;
    case "roadmap":
      return <Roadmap />;
    case "settings":
      return <Settings />;
    case "help":
      return <Help />;
    case "discover":
      return <Discover />;
    case "nft":
      return <Nft />;
    case "lend":
      return <Lend />;
    case "dating":
      return <Dating />;
    case "faith":
      return <Faith />;
    case "education":
      return <Education />;
    case "music":
      return <Music />;
    case "live":
    case "reels":
      return <Media label={view} />;
    case "taxi":
      return <Taxi />;
    case "safety":
      return <Safety />;
    case "contact":
      return <Contact />;
    case "sponsors":
      return <Sponsors />;
    case "devhub":
      return <DevHub />;
    case "bank":
      return <Bank />;
    case "insurance":
      return <Insurance />;
    case "cameo":
      return <Cameo />;
    case "ergobate":
      return <Ergobate />;
    case "agent":
      return <Agent />;
    case "games":
      return <Games />;
    default:
      return <Feed />;
  }
}

function Feed() {
  const { posts, likePost, tipPost, commentPost, go, lang } = useErgon();
  const [c, setC] = useState<Record<string, string>>({});
  return (
    <>
      <div className="card">
        <h2>Home</h2>
        <p className="muted">Ergo-first superapp prototype. High-value settlement stays under ErgoScript.</p>
        <div className="row">
          <button type="button" className="primary" onClick={() => go("roadmap")}>
            Roadmap
          </button>
          <button type="button" className="secondary" onClick={() => go("discover")}>
            Discover
          </button>
          <a className="secondary" style={{ textDecoration: "none", padding: "0.45rem 0.9rem", borderRadius: 999, border: "1px solid #444" }} href="https://ergon-network.github.io/ergon-network/" target="_blank" rel="noreferrer">
            HTML demo
          </a>
        </div>
      </div>
      {posts.map((p) => (
        <div className="card" key={p.id}>
          <strong>{p.name}</strong> <span className="meta">{p.handle} · {p.time}</span>
          {p.tag && <span className="chip on" style={{ marginLeft: 6 }}>{p.tag}</span>}
          <p style={{ margin: "0.5rem 0", lineHeight: 1.45 }}>{p.body}</p>
          <div className="row">
            <button type="button" className="secondary" onClick={() => likePost(p.id)}>
              {p.liked ? "♥" : "♡"} {p.likes}
            </button>
            <button type="button" className="secondary" onClick={() => tipPost(p.id)}>
              Tip 0.2
            </button>
          </div>
          {p.comments.map((cm) => (
            <p key={cm.id} className="muted" style={{ margin: "0.35rem 0" }}>
              · {cm.text}
            </p>
          ))}
          <input
            placeholder="Comment…"
            value={c[p.id] ?? ""}
            onChange={(e) => setC({ ...c, [p.id]: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                commentPost(p.id, c[p.id] ?? "");
                setC({ ...c, [p.id]: "" });
              }
            }}
          />
        </div>
      ))}
      <p className="muted">Lang: {lang}</p>
    </>
  );
}

function Market() {
  const { extraListings, cart, toggleCart, checkout, toggleSave, saved, go } = useErgon();
  const [cat, setCat] = useState("All");
  const items = useMemo(() => {
    const all = [...LISTINGS, ...extraListings];
    return cat === "All" ? all : all.filter((x) => x.category === cat);
  }, [extraListings, cat]);
  const total = items.filter((i) => cart.includes(i.id)).reduce((a, b) => a + b.price, 0);

  return (
    <>
      <div className="card">
        <h2>Marketplace</h2>
        <p className="muted">Real-goods style listings · demo clocks / cart</p>
        <div className="row">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className={`chip${cat === c ? " on" : ""}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      {items.map((i) => (
        <div className="card" key={i.id}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <strong>{i.title}</strong>
            <span className="price">{i.price} ERG</span>
          </div>
          <p className="meta">
            {i.seller} · {i.category} · ends ~{i.hours}h
          </p>
          <p className="muted">{i.blurb}</p>
          <div className="row">
            <button type="button" className="primary" onClick={() => toggleCart(i.id)}>
              {cart.includes(i.id) ? "In cart" : "Add"}
            </button>
            <button type="button" className="secondary" onClick={() => toggleSave(i.id)}>
              {saved.includes(i.id) ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      ))}
      {cart.length > 0 && (
        <div className="card">
          <strong>Cart · {total.toFixed(2)} ERG</strong>
          <div className="row" style={{ marginTop: 8 }}>
            <button type="button" className="primary" onClick={() => checkout(total)}>
              Checkout (demo)
            </button>
            <button type="button" className="secondary" onClick={() => go("create")}>
              Sell item
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function Wallet() {
  const { erg, bank, send, moveBank, go } = useErgon();
  const [amt, setAmt] = useState("1");
  const [to, setTo] = useState("9f…demo");
  return (
    <>
      <div className="card">
        <h2>Wallet</h2>
        <p className="price" style={{ fontSize: "1.6rem" }}>
          {erg.toFixed(2)} ERG
        </p>
        <p className="muted">Bank vault: {bank.toFixed(2)} ERG · testnet-style demo balances</p>
        <div className="row">
          <button type="button" className="secondary" onClick={() => moveBank(1, "toBank")}>
            To bank 1
          </button>
          <button type="button" className="secondary" onClick={() => moveBank(1, "toWallet")}>
            From bank 1
          </button>
          <button type="button" className="secondary" onClick={() => go("plans")}>
            Plans
          </button>
        </div>
      </div>
      <div className="card">
        <h2>Send (demo)</h2>
        <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="Address" />
        <input value={amt} onChange={(e) => setAmt(e.target.value)} placeholder="Amount" />
        <button type="button" className="primary" onClick={() => send(Number(amt) || 0, to)}>
          Send
        </button>
      </div>
    </>
  );
}

function Plans() {
  const { plan, setPlan } = useErgon();
  const rows: { id: PlanId; price: number; label: string }[] = [
    { id: "free", price: 0, label: "Free" },
    { id: "plus", price: 3, label: "Plus · 3 ERG/mo" },
    { id: "premium", price: 12, label: "Premium · 12 ERG/mo" },
    { id: "elite", price: 40, label: "Elite · 40 ERG/mo" },
  ];
  return (
    <div className="card">
      <h2>Plans</h2>
      <p className="muted">Current: <strong>{plan}</strong></p>
      {rows.map((r) => (
        <div className="list-item row" key={r.id} style={{ justifyContent: "space-between" }}>
          <span>{r.label}</span>
          <button type="button" className={plan === r.id ? "primary" : "secondary"} onClick={() => setPlan(r.id, r.price)}>
            {plan === r.id ? "Current" : "Choose"}
          </button>
        </div>
      ))}
    </div>
  );
}

function Create() {
  const { addPost, addListing, go } = useErgon();
  const [body, setBody] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("1");
  return (
    <>
      <div className="card">
        <h2>Create post</h2>
        <textarea rows={3} value={body} onChange={(e) => setBody(e.target.value)} placeholder="What's happening?" />
        <button
          type="button"
          className="primary"
          onClick={() => {
            addPost(body);
            setBody("");
            go("feed");
          }}
        >
          Post
        </button>
      </div>
      <div className="card">
        <h2>List on market</h2>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price ERG" />
        <button
          type="button"
          className="primary"
          onClick={() => {
            addListing(title, Number(price) || 1, "Home");
            setTitle("");
            go("market");
          }}
        >
          List item
        </button>
      </div>
    </>
  );
}

function Profile() {
  const { badge, checks, claimBadge, markCheck, go, erg, plan } = useErgon();
  return (
    <>
      <div className="card">
        <h2>Ergo Kalamees</h2>
        <p className="meta">@ergo_kalamees · Plasmanaut path</p>
        <p className="muted">
          {erg.toFixed(2)} ERG · plan {plan}
          {badge ? " · 🧬 badge" : ""}
        </p>
        <div className="row">
          <button type="button" className="primary" onClick={() => claimBadge()}>
            Claim Plasmanaut badge
          </button>
          <button type="button" className="secondary" onClick={() => go("settings")}>
            Settings
          </button>
        </div>
      </div>
      <div className="card">
        <h2>Contribution checks</h2>
        {(Object.keys(checks) as (keyof typeof checks)[]).map((id) => (
          <div className="list-item row" key={id} style={{ justifyContent: "space-between" }}>
            <span>{id}</span>
            <button type="button" className="secondary" onClick={() => markCheck(id)}>
              {checks[id] ? "✓" : "Mark"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

function Ai() {
  const { aiLog, ask } = useErgon();
  const [q, setQ] = useState("");
  return (
    <div className="card">
      <h2>Ergon AI</h2>
      <p className="muted">Labelled prototype guide — not a wallet.</p>
      <div style={{ maxHeight: 280, overflow: "auto", marginBottom: 8 }}>
        {aiLog.map((m, i) => (
          <p key={i} className="muted">
            <strong style={{ color: "var(--text)" }}>{m.role}:</strong> {m.text}
          </p>
        ))}
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about escrow, Plasma…" />
      <button
        type="button"
        className="primary"
        onClick={() => {
          ask(q);
          setQ("");
        }}
      >
        Ask
      </button>
    </div>
  );
}

function Trade() {
  const { placeOrder, orders, closeOrders } = useErgon();
  return (
    <div className="card">
      <h2>Ergo Trader</h2>
      <p className="muted">Demo orders only</p>
      <div className="row">
        <button type="button" className="primary" onClick={() => placeOrder({ pair: "ERG/USDT", side: "Buy", amount: 10, price: 1.46 })}>
          Buy ERG demo
        </button>
        <button type="button" className="secondary" onClick={() => placeOrder({ pair: "ERG/USDT", side: "Sell", amount: 5, price: 1.46 })}>
          Sell demo
        </button>
        <button type="button" className="secondary" onClick={() => closeOrders()}>
          Close all
        </button>
      </div>
      {orders.map((o) => (
        <p key={o.id} className="muted">
          {o.side} {o.amount} {o.pair} @ {o.price}
        </p>
      ))}
    </div>
  );
}

function Messages() {
  const { threads, threadId, openThread, sendMsg } = useErgon();
  const [text, setText] = useState("");
  const th = threads.find((x) => x.id === threadId) ?? threads[0];
  return (
    <>
      <div className="card row">
        {threads.map((t) => (
          <button key={t.id} type="button" className={`chip${threadId === t.id ? " on" : ""}`} onClick={() => openThread(t.id)}>
            {t.name}
          </button>
        ))}
      </div>
      <div className="card">
        <h2>{th?.name}</h2>
        {th?.lines.map((l) => (
          <p key={l.id} className="muted">
            <strong style={{ color: "var(--text)" }}>{l.from}:</strong> {l.text}
          </p>
        ))}
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Message" />
        <button
          type="button"
          className="primary"
          onClick={() => {
            sendMsg(text);
            setText("");
          }}
        >
          Send
        </button>
      </div>
    </>
  );
}

function Groups() {
  const { joined, joinGroup } = useErgon();
  const groups = [
    { id: "sports", name: "🏅 Sports groups" },
    { id: "builders", name: "Ergo Builders" },
    { id: "plasma", name: "🧬 Plasmanauts HQ" },
  ];
  return (
    <div className="card">
      <h2>Groups</h2>
      {groups.map((g) => (
        <div className="list-item row" key={g.id} style={{ justifyContent: "space-between" }}>
          <span>{g.name}</span>
          <button type="button" className="secondary" onClick={() => joinGroup(g.id)}>
            {joined.includes(g.id) ? "Joined" : "Join"}
          </button>
        </div>
      ))}
    </div>
  );
}

function Share() {
  const { shareExtra, claimedShare, claimShare, addShare } = useErgon();
  const items = [...SHARE, ...shareExtra];
  return (
    <div className="card">
      <h2>Charity / Share</h2>
      <p className="muted">Olio-style surplus · demo</p>
      {items.map((i) => (
        <div className="list-item" key={i.id}>
          <strong>{i.title}</strong>
          <p className="meta">
            {i.kind} · {i.who} · {i.km}
          </p>
          <p className="muted">{i.note}</p>
          <button type="button" className="secondary" disabled={claimedShare.includes(i.id)} onClick={() => claimShare(i.id)}>
            {claimedShare.includes(i.id) ? "Claimed" : "Claim"}
          </button>
        </div>
      ))}
      <button type="button" className="primary" onClick={() => addShare("Surplus bread", "food")}>
        Add share item
      </button>
    </div>
  );
}

function Roadmap() {
  const { readPhases, markPhase } = useErgon();
  return (
    <div className="card">
      <h2>Roadmap · Mainnet</h2>
      <p className="muted">Security first. No mainnet value until specs + testnet.</p>
      {PHASES.map((p) => (
        <div className="list-item" key={p.id}>
          <strong>{p.title}</strong>
          <ul className="muted" style={{ paddingLeft: "1.1rem", margin: "0.35rem 0" }}>
            {p.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
          <button type="button" className="secondary" onClick={() => markPhase(p.id)}>
            {readPhases.includes(p.id) ? "Read ✓" : "Mark read"}
          </button>
        </div>
      ))}
    </div>
  );
}

function Settings() {
  const { settings, patchSettings, lang, setLang, resetAll } = useErgon();
  return (
    <div className="card">
      <h2>Settings</h2>
      <div className="row" style={{ marginBottom: 8 }}>
        {LANGS.map((l) => (
          <button key={l.id} type="button" className={`chip${lang === l.id ? " on" : ""}`} onClick={() => setLang(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
      {(
        [
          ["motion", "Motion"],
          ["compact", "Compact"],
          ["hour12", "12-hour clock"],
          ["testnet", "Testnet mode"],
          ["online", "Show online"],
          ["aiSuggest", "AI suggestions"],
          ["adultLock", "Adult lock"],
        ] as const
      ).map(([k, label]) => (
        <label key={k} className="list-item row" style={{ justifyContent: "space-between" }}>
          <span>{label}</span>
          <input
            type="checkbox"
            checked={Boolean(settings[k as keyof typeof settings])}
            onChange={(e) => patchSettings({ [k]: e.target.checked })}
          />
        </label>
      ))}
      <button type="button" className="secondary" onClick={() => resetAll()}>
        Reset local data
      </button>
    </div>
  );
}

function Help() {
  return (
    <div className="card">
      <h2>Ask & Help</h2>
      <p className="muted">
        This React shell uses the same module map as the HTML prototype. Live static demo:{" "}
        <a href="https://ergon-network.github.io/ergon-network/" target="_blank" rel="noreferrer">
          ergon-network.github.io
        </a>
      </p>
    </div>
  );
}

function Discover() {
  return (
    <div className="card">
      <h2>Discover</h2>
      <p className="muted">Ergo root · Solana speed · Cardano · ETH L2 · ICP cloud</p>
      <div className="row">
        <a href="https://ergoplatform.org" target="_blank" rel="noreferrer">
          Ergo
        </a>
        <a href="https://internetcomputer.org" target="_blank" rel="noreferrer">
          ICP
        </a>
        <a href="https://github.com/Ergon-Network/ergon-network" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </div>
  );
}

function Nft() {
  const { nftBid, myBid, bid } = useErgon();
  return (
    <div className="card">
      <h2>Genesis NFT</h2>
      <p className="muted">Dream Team · high bid {nftBid} ERG · your bid {myBid}</p>
      <button type="button" className="primary" onClick={() => bid(nftBid + 0.5)}>
        Bid +0.5
      </button>
    </div>
  );
}

function Lend() {
  const { supplied, borrowed, supply, borrow, repay, donate } = useErgon();
  return (
    <div className="card">
      <h2>Lend & Donate</h2>
      <p className="muted">
        Supplied {supplied} · Borrowed {borrowed}
      </p>
      <div className="row">
        <button type="button" className="primary" onClick={() => supply(1)}>
          Supply 1
        </button>
        <button type="button" className="secondary" onClick={() => borrow(0.5)}>
          Borrow 0.5
        </button>
        <button type="button" className="secondary" onClick={() => repay(0.5)}>
          Repay 0.5
        </button>
        <button type="button" className="secondary" onClick={() => donate("ERG", 0.2, "community")}>
          Donate 0.2
        </button>
      </div>
    </div>
  );
}

function Dating() {
  const { swipe } = useErgon();
  return (
    <div className="card">
      <h2>Dating</h2>
      <p className="muted">Verified / real-name main profile · demo cards</p>
      <div className="row">
        <button type="button" className="secondary" onClick={() => swipe("demo1", false)}>
          Pass
        </button>
        <button type="button" className="primary" onClick={() => swipe("demo1", true)}>
          Like
        </button>
      </div>
    </div>
  );
}

function Faith() {
  const { faithJoined, joinFaith } = useErgon();
  return (
    <div className="card">
      <h2>Faith & Spirit</h2>
      {FAITH.map((f) => (
        <div className="list-item" key={f.id}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <strong>{f.title}</strong>
            <button type="button" className="secondary" onClick={() => joinFaith(f.id)}>
              {faithJoined.includes(f.id) ? "In" : "Join"}
            </button>
          </div>
          <p className="muted">{f.body}</p>
        </div>
      ))}
    </div>
  );
}

function Education() {
  return (
    <div className="card">
      <h2>Education</h2>
      <p className="muted">ErgoScript, wallets, testnet-first. See Roadmap for phases.</p>
    </div>
  );
}

function Music() {
  const { tracks, addTrack } = useErgon();
  const [title, setTitle] = useState("");
  return (
    <div className="card">
      <h2>Radio & Music</h2>
      {tracks.map((t) => (
        <p key={t.id} className="muted">
          <strong style={{ color: "var(--text)" }}>{t.title}</strong> — {t.note}
        </p>
      ))}
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Track title" />
      <button
        type="button"
        className="primary"
        onClick={() => {
          addTrack(title, "upload note");
          setTitle("");
        }}
      >
        Add
      </button>
    </div>
  );
}

function Media({ label }: { label: string }) {
  return (
    <div className="card">
      <h2>{label}</h2>
      <p className="muted">Short-form / live shell — wire real streams later.</p>
    </div>
  );
}

function Taxi() {
  const { ride, setRide, payRide, setDriver, driver } = useErgon();
  return (
    <div className="card">
      <h2>Taxi / Ride</h2>
      <label className="row" style={{ justifyContent: "space-between" }}>
        <span>Driver mode</span>
        <input type="checkbox" checked={driver} onChange={(e) => setDriver(e.target.checked)} />
      </label>
      <button
        type="button"
        className="primary"
        onClick={() =>
          setRide({
            pickup: "Shoreditch",
            dest: "King's Cross",
            status: "matched",
            driver: "Demo driver",
            fare: 1.2,
          })
        }
      >
        Book demo ride
      </button>
      {ride && (
        <p className="muted">
          {ride.pickup} → {ride.dest} · {ride.status} · {ride.fare} ERG
          <br />
          <button type="button" className="secondary" onClick={() => payRide()}>
            Pay fare
          </button>
        </p>
      )}
    </div>
  );
}

function Safety() {
  return (
    <div className="card">
      <h2>Safety rules</h2>
      <p className="muted">No scams · 21+ gated adult · bots labelled · real goods only · report harm.</p>
    </div>
  );
}

function Contact() {
  const { sendContact } = useErgon();
  return (
    <div className="card">
      <h2>Contact</h2>
      <textarea rows={3} placeholder="Message" />
      <button type="button" className="primary" onClick={() => sendContact()}>
        Send (local count)
      </button>
    </div>
  );
}

function Sponsors() {
  return (
    <div className="card">
      <h2>Sponsors & Supporters</h2>
      <p className="muted">Slots for logos and underwriting — no chain control sold.</p>
    </div>
  );
}

function DevHub() {
  return (
    <div className="card">
      <h2>Dev & Marketing</h2>
      <p className="muted">
        <a href="https://github.com/Ergon-Network/ergon-network" target="_blank" rel="noreferrer">
          ergon-network
        </a>{" "}
        · HTML prototype + docs · this React shell is npm-runnable
      </p>
    </div>
  );
}

function Bank() {
  const { bank, erg, moveBank } = useErgon();
  return (
    <div className="card">
      <h2>Ergo Bank</h2>
      <p className="price">{bank.toFixed(2)} ERG</p>
      <p className="muted">Wallet {erg.toFixed(2)}</p>
      <button type="button" className="primary" onClick={() => moveBank(2, "toBank")}>
        Deposit 2
      </button>
    </div>
  );
}

function Insurance() {
  const { policy, claim, buyPolicy, fileClaim } = useErgon();
  return (
    <div className="card">
      <h2>Insurance</h2>
      <p className="muted">{policy ?? "No policy"}</p>
      <button type="button" className="primary" onClick={() => buyPolicy("Home basic", 1.5)}>
        Buy demo policy
      </button>
      <button type="button" className="secondary" onClick={() => fileClaim("Demo claim")}>
        File claim
      </button>
      {claim && <p className="muted">{claim}</p>}
    </div>
  );
}

function Cameo() {
  const { shouts, bookShout } = useErgon();
  const [b, setB] = useState("");
  return (
    <div className="card">
      <h2>One Shout</h2>
      <input value={b} onChange={(e) => setB(e.target.value)} placeholder="Brief" />
      <button
        type="button"
        className="primary"
        onClick={() => {
          bookShout(b);
          setB("");
        }}
      >
        Book
      </button>
      {shouts.map((x) => (
        <p key={x.id} className="muted">
          {x.brief}
        </p>
      ))}
    </div>
  );
}

function Ergobate() {
  const { ageOk, setAge } = useErgon();
  return (
    <div className="card">
      <h2>Ergobate 21+</h2>
      {!ageOk ? (
        <>
          <p className="muted">ID + selfie gate in production. Demo confirm only.</p>
          <button type="button" className="primary" onClick={() => setAge(true)}>
            I am 21+
          </button>
        </>
      ) : (
        <p className="muted">Unlocked (demo). Adult content not hosted here.</p>
      )}
    </div>
  );
}

function Agent() {
  return (
    <div className="card">
      <h2>Ergon AI Agent</h2>
      <p className="muted">ICP / agent hooks later. Use Ergon AI for labelled Q&A now.</p>
    </div>
  );
}

function Games() {
  const { registerGame, registered } = useErgon();
  return (
    <div className="card">
      <h2>Games</h2>
      <button type="button" className="primary" onClick={() => registerGame("poker", 0.5)}>
        Register poker table 0.5 ERG
      </button>
      <p className="muted">{registered.join(", ") || "None yet"}</p>
    </div>
  );
}
