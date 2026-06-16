import { useState, useEffect, useRef } from "react";
import "./App.css";

const RACE_CALENDAR = [
  { id: "race1", flag: "🇦🇺", name: "Australia",    dates: "Mar 06–08" },
  { id: "race2", flag: "🇨🇳", name: "China",         dates: "Mar 13–15" },
  { id: "race3", flag: "🇯🇵", name: "Japan",         dates: "Mar 27–29" },
  { id: "race4", flag: "🇧🇭", name: "Bahrain",       dates: "Apr 10–12" },
  { id: "race5", flag: "🇸🇦", name: "Saudi Arabia",  dates: "Apr 17–19" },
  { id: "race6", flag: "🇺🇸", name: "Miami",         dates: "May 01–03" },
];

const TICKETS = [
  {
    value: "ga",
    name: "General Admission",
    desc: "Roam the circuit and soak up the atmosphere from multiple vantage points across the track.",
    badge: "Standard",
    price: "$89",
  },
  {
    value: "reserved",
    name: "Reserved Grandstand",
    desc: "Guaranteed seating with excellent sightlines of the start/finish straight and pit lane action.",
    badge: "Popular",
    price: "$185",
  },
  {
    value: "grandstand",
    name: "Premium Grandstand",
    desc: "Prime covered grandstand seats with elevated views of the circuit's most exciting overtaking zones.",
    badge: "Premium",
    price: "$310",
  },
  {
    value: "hospitality",
    name: "Paddock Club Hospitality",
    desc: "The ultimate F1 experience — exclusive paddock access, gourmet dining and unparalleled proximity to the teams.",
    badge: "VIP",
    price: "$950",
  },
];

const MERCH = [
  { name: "T-Shirt", price: "$50" },
  { name: "Cap",     price: "$30" },
  { name: "Jacket",  price: "$120" },
  { name: "Hoodie",  price: "$90" },
];

const CHAMPIONS = [
  { year: 2024, driver: "Max Verstappen",  team: "Red Bull Racing", wins: 9,  emoji: "🏎️" },
  { year: 2023, driver: "Max Verstappen",  team: "Red Bull Racing", wins: 19, emoji: "🏎️" },
  { year: 2022, driver: "Max Verstappen",  team: "Red Bull Racing", wins: 15, emoji: "🏎️" },
  { year: 2021, driver: "Max Verstappen",  team: "Red Bull Racing", wins: 10, emoji: "🏎️" },
  { year: 2020, driver: "Lewis Hamilton",  team: "Mercedes",        wins: 11, emoji: "⭐" },
  { year: 2019, driver: "Lewis Hamilton",  team: "Mercedes",        wins: 11, emoji: "⭐" },
  { year: 2018, driver: "Lewis Hamilton",  team: "Mercedes",        wins: 11, emoji: "⭐" },
  { year: 2017, driver: "Lewis Hamilton",  team: "Mercedes",        wins: 9,  emoji: "⭐" },
  { year: 2016, driver: "Nico Rosberg",    team: "Mercedes",        wins: 9,  emoji: "🥇" },
  { year: 2015, driver: "Lewis Hamilton",  team: "Mercedes",        wins: 10, emoji: "⭐" },
  { year: 2014, driver: "Lewis Hamilton",  team: "Mercedes",        wins: 11, emoji: "⭐" },
  { year: 2013, driver: "Sebastian Vettel",team: "Red Bull Racing", wins: 13, emoji: "🏆" },
  { year: 2012, driver: "Sebastian Vettel",team: "Red Bull Racing", wins: 5,  emoji: "🏆" },
  { year: 2011, driver: "Sebastian Vettel",team: "Red Bull Racing", wins: 11, emoji: "🏆" },
  { year: 2010, driver: "Sebastian Vettel",team: "Red Bull Racing", wins: 5,  emoji: "🏆" },
];

const RACE_DETAILS = {
  name: "Australian Grand Prix",
  sessions: [
    {
      label: "Practice 1",
      rows: [
        { pos: 1, driver: "Charles Leclerc",  team: "Ferrari",   time: "1:19.827" },
        { pos: 2, driver: "Oscar Piastri",    team: "McLaren",   time: "+0.337"   },
        { pos: 3, driver: "Lewis Hamilton",   team: "Mercedes",  time: "+0.349"   },
        { pos: 4, driver: "Max Verstappen",   team: "Red Bull",  time: "+0.681"   },
      ],
    },
    {
      label: "Practice 2",
      rows: [
        { pos: 1, driver: "Max Verstappen",   team: "Red Bull",  time: "1:18.901" },
        { pos: 2, driver: "Charles Leclerc",  team: "Ferrari",   time: "+0.210"   },
        { pos: 3, driver: "Lando Norris",     team: "McLaren",   time: "+0.320"   },
      ],
    },
    {
      label: "Qualifying",
      rows: [
        { pos: 1, driver: "Charles Leclerc",  team: "Ferrari",   time: "1:18.401" },
        { pos: 2, driver: "Oscar Piastri",    team: "McLaren",   time: "+0.122"   },
        { pos: 3, driver: "Lewis Hamilton",   team: "Mercedes",  time: "+0.210"   },
      ],
    },
    {
      label: "Main Race",
      rows: [
        { pos: 1, driver: "Charles Leclerc",  team: "Ferrari",   time: "1:32:11" },
        { pos: 2, driver: "Oscar Piastri",    team: "McLaren",   time: "+2.1s"   },
        { pos: 3, driver: "Lewis Hamilton",   team: "Mercedes",  time: "+5.3s"   },
      ],
    },
  ],
};

const SYLLABUS = [
  {
    co: "CO1",
    title: "Foundations of Front-End Engineering & Framework Design",
    topics: [
      "The problem frameworks solve",
      "Imperative vs declarative UIs",
      "Engineering constraints of front-end systems",
      "DOM limitations & Virtual DOM as an engineering abstraction",
      "Unidirectional data flow & component-driven thinking",
      "Rendering pipeline & reconciliation (engineering logic, not React.exe)",
      "How frameworks abstract complexity",
      "Architectural concepts enabling React-like frameworks (composition, immutability, reactive state)",
    ],
  },
  {
    co: "CO2",
    title: "JavaScript & TypeScript Engineering for Frameworks",
    topics: [
      "ES6+ essentials for framework engineering",
      "Closures as memory/state constructs",
      "Functional programming in UI & immutability and pure functions",
      "Module patterns",
      "Async/await and promise chains for UI updates",
      "Error boundaries at JS level",
      "TS types/interfaces/generics to enforce UI correctness",
      "Architecture of a front-end codebase (folder organization, modules, services)",
    ],
  },
  {
    co: "CO3",
    title: "React Component Model (Engineering View, Not Syntax View)",
    topics: [
      "Component as deterministic UI function",
      "Props as configuration contract",
      "State as dynamic runtime data",
      "Side-effects as controlled event loops",
      "React hooks as abstractions over lifecycle",
      "Reconciliation: how React decides to re-render",
      "Controlled vs uncontrolled UI engineering",
      "Component composition patterns & designing reusable components",
      "Styling approaches: CSS Modules, styled frameworks, Tailwind (engineering reasoning for each)",
    ],
  },
  {
    co: "CO4",
    title: "State Architecture, Async Data Engineering & API Integration",
    topics: [
      "Lifting state, state co-location & derived state",
      "Global state requirements & React Context engineering rationale",
      "API service layers & async flow control",
      "Race conditions & stale state problems",
      "Data caching strategies & skeleton UIs",
      "Architectural patterns: container-presenter, smart-dumb components",
      "Error boundaries in React",
      "Handling complex UI events and async sequencing",
    ],
  },
  {
    co: "CO5",
    title: "Routing, Forms, Accessibility & Performance Engineering",
    topics: [
      "SPA routing fundamentals & dynamic/nested routing",
      "Rendering boundaries & protected routes",
      "Form engineering: validation pipelines, controlled forms, error surfaces",
      "Accessibility engineering: ARIA, keyboard flow, color contrast",
      "Performance tuning: virtualization, memoization, keying",
      "Batching renders & lazy loading",
      "Architectural tradeoffs in performance engineering",
    ],
  },
  {
    co: "CO6",
    title: "Build Systems, Testing, CI/CD & Deployment Engineering",
    topics: [
      "Why bundlers exist & Vite/Webpack engineering flow",
      "Bundling, tree-shaking, minification, asset optimization",
      "Environment configs, error reporting & linting/formatting",
      "React testing (unit, integration) with Jest & RTL",
      "CI/CD pipeline design",
      "Cloud deployment (Netlify/Vercel)",
      "Monitoring production & performance evaluation through Lighthouse",
      "Engineering practices for maintainability and scalability",
    ],
  },
];

function useCountdown(targetDateStr) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const target = new Date(targetDateStr).getTime();

    const tick = () => {
      const dist = target - Date.now();
      if (dist < 0) {
        setTime("Race started!");
        return;
      }
      const d = Math.floor(dist / 86400000);
      const h = Math.floor((dist % 86400000) / 3600000);
      const m = Math.floor((dist % 3600000) / 60000);
      const s = Math.floor((dist % 60000) / 1000);
      setTime(`${d}d ${h}h ${m}m ${s}s`);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDateStr]);

  return time;
}


function Navbar({ onViewChange, lightTheme, onToggleTheme }) {
  const timer = useCountdown("Mar 13, 2026 13:00:00");

  return (
    <nav className="f1-nav">
      <div className="nav-brand">
        <div className="nav-logo-row">
          <span className="nav-logo">F1</span>
          <span className="nav-site-name">Hub</span>
        </div>
        <div className="nav-next-label">Next Race</div>
        <div className="nav-timer">{timer}</div>
      </div>

      <div className="nav-actions">
        <button className="btn-outline" onClick={() => onViewChange("raceDetails")}>
          Race Details
        </button>
        <button className="btn-danger" onClick={() => onViewChange("winners")}>
          History
        </button>
        <button className="btn-light" onClick={onToggleTheme}>
          {lightTheme ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
}


function Hero({ onBookNow }) {
  return (
    <section
      className="hero"
      style={{
        backgroundImage:
          "url('/images/rosberg-nico-abu-dhabi_3383081.jpg')",
      }}
    >
      <div className="hero-overlay" />

      <div className="hero-content">
        <h1>
          Experience The <span>Speed</span> of Formula 1
        </h1>

        <p>
          Book tickets, vote teams & shop official merch
        </p>

        <button
          className="hero-cta"
          onClick={onBookNow}
        >
          Book Tickets →
        </button>
      </div>
    </section>
  );
}


function RaceCalendar() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <section>
      <h2 className="section-heading">2026 Race Calendar</h2>
      <div className="accordion-wrap">
        {RACE_CALENDAR.map((race) => (
          <div className="acc-item" key={race.id}>
            <button
              className={`acc-btn${openId === race.id ? " open" : ""}`}
              onClick={() => toggle(race.id)}
            >
              <span>
                {race.flag} {race.name} — {race.dates}
              </span>
              <span className={`acc-arrow${openId === race.id ? " open" : ""}`}>▼</span>
            </button>

            {openId === race.id && (
              <div className="acc-body">
                Friday: Practice <br />
                Saturday: Qualifying <br />
                Sunday: Race
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   COMPONENT — Booking Section
══════════════════════════════════════════ */
function BookingSection({ bookingRef }) {
  const [name,   setName]   = useState("");
  const [phone,  setPhone]  = useState("");
  const [email,  setEmail]  = useState("");
  const [race,   setRace]   = useState("");
  const [day,    setDay]    = useState("sun");
  const [ticket, setTicket] = useState("ga");

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("Please fill in your name to continue.");
      return;
    }
    alert("Booking confirmed! We'll send your tickets to your email shortly. 🏁");
  };

  const DAYS = [
    { val: "fri", label: "FRI", sub: "Practice"   },
    { val: "sat", label: "SAT", sub: "Qualifying" },
    { val: "sun", label: "SUN", sub: "Race Day"   },
  ];

  return (
    <section className="booking-section" ref={bookingRef}>
      {/* Header */}
      <div className="booking-header">
        <div className="section-tag">Official Tickets</div>
        <h2>Book Your Grand Prix</h2>
        <p>Select your race, choose your experience and secure your place on the grid</p>
      </div>

      {/* Steps */}
      <div className="booking-steps">
        <div className="step active">
          <div className="step-num">1</div>
          <span>Details</span>
        </div>
        <div className="step-line" />
        <div className="step">
          <div className="step-num">2</div>
          <span>Select Tickets</span>
        </div>
        <div className="step-line" />
        <div className="step">
          <div className="step-num">3</div>
          <span>Confirm</span>
        </div>
      </div>

      {/* Main grid */}
      <div className="booking-wrapper">
        {/* LEFT — Form inputs */}
        <div className="booking-left">
          {/* Personal details */}
          <div className="form-block">
            <div className="form-block-title">Personal Details</div>
            <input
              className="f1-input"
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="f1-input"
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <input
              className="f1-input"
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Grand Prix selector */}
          <div className="form-block">
            <div className="form-block-title">Select Grand Prix</div>
            <select
              className="f1-select"
              value={race}
              onChange={(e) => setRace(e.target.value)}
            >
              <option value="" disabled>— Choose Your Race —</option>
              <option>🇲🇨 Monaco Grand Prix</option>
              <option>🇬🇧 British Grand Prix — Silverstone</option>
              <option>🇦🇪 Abu Dhabi Grand Prix</option>
              <option>🇳🇱 Dutch Grand Prix — Zandvoort</option>
            </select>
          </div>

          {/* Day picker */}
          <div className="form-block">
            <div className="form-block-title">Race Weekend Day</div>
            <div className="day-grid">
              {DAYS.map(({ val, label, sub }) => (
                <div key={val} onClick={() => setDay(val)} style={{ cursor: "pointer" }}>
                  <span className={`day-pill-label${day === val ? " selected" : ""}`}>
                    {label}
                    <span className="day-sub">{sub}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Ticket cards */}
        <div className="booking-right">
          {TICKETS.map((t) => (
            <div
              key={t.value}
              className={`ticket-card${ticket === t.value ? " selected" : ""}`}
              onClick={() => setTicket(t.value)}
            >
              <div className="ticket-dot">
                {ticket === t.value && <div className="ticket-dot-fill" />}
              </div>
              <div className="ticket-info">
                <div className="ticket-name">{t.name}</div>
                <div className="ticket-desc">{t.desc}</div>
              </div>
              <div className="ticket-right">
                <div className="ticket-badge">{t.badge}</div>
                <div className="ticket-price">{t.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="booking-submit-row">
        <div className="booking-note">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e10600" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8"  x2="12"    y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          Tickets are non-refundable. Subject to availability.
        </div>
        <button className="f1-submit-btn" onClick={handleSubmit}>
          Confirm Booking
        </button>
      </div>
    </section>
  );
}


function Merch() {
  return (
    <section className="merch-section">
      <h2 className="section-heading">Official Merchandise</h2>
      <div className="grid-container">
        {MERCH.map((item) => (
          <div className="card-custom" key={item.name}>
            {item.name} — {item.price}
          </div>
        ))}
      </div>
    </section>
  );
}
function GallerySection() {
  return (
    <section className="gallery-section">
      <h2 className="section-heading">
        F1 Legends Gallery
      </h2>

      <div className="gallery-grid">
        <img
          src="/images/rosberg-nico-abu-dhabi_3383081.jpg"
          alt="Rosberg"
        />

        <img
          src="/images/sebastian-vettel-back-in-an-f1-car-1-16.jpg"
          alt="Vettel"
        />

        <img
          src="/images/GettyImages-1809465054-d853547395.jpg"
          alt="Formula 1"
        />
      </div>
    </section>
  );
}


function AudioSection() {
  return (
    <section className="audio-section">
      <h2 className="section-heading">Listen to Engine Sound</h2>
      <audio controls>
        <source src="/Mdqskv0zbM1KiIW.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </section>
  );
}

/* ══════════════════════════════════════════
   COMPONENT — Syllabus CTA (on home page)
══════════════════════════════════════════ */
function SyllabusCTA({ onViewChange }) {
  return (
    <section className="syllabus-cta-section">
      <h2 className="section-heading">React.js Syllabus</h2>
      <p>This project is built as part of the React.js course. View the full course outcomes.</p>
      <button className="f1-submit-btn" onClick={() => onViewChange("syllabus")}>
        View Syllabus →
      </button>
    </section>
  );
}

/* ══════════════════════════════════════════
   VIEW — Race Details
══════════════════════════════════════════ */
function RaceDetailsView({ onBack }) {
  return (
    <div className="race-details-view">
      <button className="back-link" onClick={onBack}>← Back to F1 Hub</button>

      <div className="rd-header">
        <div className="section-tag">Session Results</div>
        <h1>{RACE_DETAILS.name}</h1>
      </div>

      {RACE_DETAILS.sessions.map((session) => (
        <div className="session-block" key={session.label}>
          <h3>{session.label}</h3>
          <table className="f1-table">
            <thead>
              <tr>
                <th>POS</th>
                <th>Driver</th>
                <th>Team</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {session.rows.map((row) => (
                <tr key={row.pos}>
                  <td>{row.pos}</td>
                  <td className="td-driver">{row.driver}</td>
                  <td>{row.team}</td>
                  <td className="td-time">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

function WinnersView({ onBack }) {
  const [openYear, setOpenYear] = useState(null);

  const toggle = (year) => setOpenYear(openYear === year ? null : year);

  return (
    <div className="winners-view">
      <button className="back-link" onClick={onBack}>← Back to F1 Hub</button>

      <div className="winners-header">
        <div className="section-tag">Hall of Champions</div>
        <h1>Past World Champions</h1>
        <p>Formula 1 World Drivers' Championship — 2010 to 2024</p>
      </div>

      <div className="winners-grid">
        {CHAMPIONS.map((c) => (
          <div className="winner-card" key={c.year}>
            <div className="winner-card-img">{c.emoji}</div>
            <div className="winner-card-body">
              <span className="year-badge">{c.year}</span>
              <div className="winner-name">
                {c.driver}
                <button className="arrow-btn" onClick={() => toggle(c.year)}>
                  {openYear === c.year ? "▲" : "▼"}
                </button>
              </div>
              {openYear === c.year && (
                <div className="winner-details">
                  <div className="detail-row">
                    <span className="detail-label">Team</span>
                    <span className="detail-value">{c.team}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Wins</span>
                    <span className="detail-value">{c.wins}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   VIEW — Syllabus
══════════════════════════════════════════ */
function SyllabusView({ onBack }) {
  const [openCo, setOpenCo] = useState(null);

  const toggle = (co) => setOpenCo(openCo === co ? null : co);

  return (
    <div className="syllabus-view">
      <button className="back-link" onClick={onBack}>← Back to F1 Hub</button>

      <div className="syllabus-header">
        <div className="section-tag">React.js Course</div>
        <h1>Course Syllabus</h1>
        <p>Front-End Engineering &amp; Framework Design — 6 Course Outcomes</p>
      </div>

      <div className="syllabus-accordion">
        {SYLLABUS.map((item) => (
          <div className="syl-item" key={item.co}>
            <button
              className={`syl-btn${openCo === item.co ? " open" : ""}`}
              onClick={() => toggle(item.co)}
            >
              <div className="syl-btn-left">
                <span className="syl-co-badge">{item.co}</span>
                <span>{item.title}</span>
              </div>
              <span className={`syl-arrow${openCo === item.co ? " open" : ""}`}>▼</span>
            </button>

            {openCo === item.co && (
              <div className="syl-body">
                <ul>
                  {item.topics.map((topic, i) => (
                    <li key={i}>{topic}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   ROOT — App
══════════════════════════════════════════ */
export default function App() {
  const [view, setView] = useState("home");
  const [lightTheme, setLightTheme] = useState(false);
  const bookingRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("light-theme", lightTheme);
  }, [lightTheme]);

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // Page navigation
  if (view === "raceDetails")
    return <RaceDetailsView onBack={() => setView("home")} />;

  if (view === "winners")
    return <WinnersView onBack={() => setView("

  /* ── Home page ── */
  
    return (
  <>
    <Navbar
      onViewChange={setView}
      lightTheme={lightTheme}
      onToggleTheme={() => setLightTheme((v) => !v)}
    />

    <Hero onBookNow={scrollToBooking} />

    <RaceCalendar />

    <BookingSection bookingRef={bookingRef} />

    <GallerySection />

    <VideoSection />

    <Merch />

    <AudioSection />

    <SyllabusCTA onViewChange={setView} />
  </>
);
function VideoSection() {
  return (
    <section className="video-section">
      <h2 className="section-heading">
        F1 Highlights
      </h2>

      <div className="video-grid">

        <video controls width="100%">
          <source
            src="/videos/F1 Drivers ROASTED The Best of F1 75 Live.mp4"
            type="video/mp4"
          />
        </video>

        <video controls width="100%">
          <source
            src="/videos/Five_Epic_Lewis_Hamilton_vs._Max_Verstappen_Battles.mp4"
            type="video/mp4"
          />
        </video>

      </div>
    </section>
  );
}

function AudioSection() {
  return (
    <section className="audio-section">
      <h2 className="section-heading">
        F1 Engine Sound
      </h2>

      <audio controls>
        <source
          src="/audios/Mdqskv0zbM1KiIW.mp3"
          type="audio/mpeg"
        />
      </audio>
    </section>
  );
}