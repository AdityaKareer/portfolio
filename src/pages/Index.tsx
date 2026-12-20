import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { about, awards, education, experience, languages, profile, projects, skills } from "@/content";
import "@/site.css";

const C = { blue: "#3b4fd8", teal: "#4fc1c6", sun: "#f7e463", red: "#e8452c", navy: "#0b1433" };
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)} ${f((n >> 8) & 255)} ${f(n & 255)})`;
};

/* One shipping container: front face, lit top, shadowed side, ribs. */
const Box = ({ x, y, w = 118, h = 46, c }: { x: number; y: number; w?: number; h?: number; c: string }) => {
  const d = 12;
  const ribs = Array.from({ length: Math.floor(w / 10) - 1 }, (_, i) => x + 8 + i * 10);
  return (
    <g>
      <polygon points={`${x},${y} ${x + d},${y - d} ${x + w + d},${y - d} ${x + w},${y}`} fill={shade(c, 1.25)} />
      <polygon points={`${x + w},${y} ${x + w + d},${y - d} ${x + w + d},${y + h - d} ${x + w},${y + h}`} fill={shade(c, 0.6)} />
      <rect x={x} y={y} width={w} height={h} fill={c} />
      {ribs.map((rx) => (
        <line key={rx} x1={rx} y1={y + 4} x2={rx} y2={y + h - 4} stroke={shade(c, 0.78)} strokeWidth="2" />
      ))}
      <rect x={x} y={y} width={w} height={3} fill={shade(c, 1.35)} />
    </g>
  );
};

/* Hero picture: a container yard under a gantry crane, one box being checked. */
const Yard = () => {
  const rows: { x: number; y: number; c: string }[] = [
    { x: 40, y: 330, c: C.blue }, { x: 170, y: 330, c: C.teal }, { x: 300, y: 330, c: C.red }, { x: 430, y: 330, c: C.blue },
    { x: 105, y: 276, c: C.sun }, { x: 235, y: 276, c: C.blue }, { x: 365, y: 276, c: C.teal },
    { x: 170, y: 222, c: C.red }, { x: 300, y: 222, c: C.sun },
  ];
  return (
    <svg className="yard" viewBox="0 0 600 418" role="img" aria-label="Illustration of a container yard with a crane inspecting one container">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16245a" />
          <stop offset="1" stopColor="#0b1433" />
        </linearGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.sun} stopOpacity="0.55" />
          <stop offset="1" stopColor={C.sun} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="600" height="470" fill="url(#sky)" />
      {/* stars */}
      {[[40, 40], [130, 24], [220, 56], [300, 20], [370, 48], [560, 30], [250, 110], [30, 150], [580, 170]].map(([x, y], i) => (
        <circle key={i} className="twinkle" style={{ animationDelay: `${i * 0.37}s` }} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} fill="#dfe4f7" />
      ))}
      <circle cx="470" cy="96" r="44" fill={C.sun} opacity="0.9" />
      <circle className="halo" cx="470" cy="96" r="44" fill="none" stroke={C.sun} strokeWidth="2" />
      {/* AI node network in the sky, fed by the checked container */}
      <g stroke={C.teal} strokeWidth="2" fill="none" opacity="0.9">
        <path className="flow" d="M372 196 C372 150 340 150 330 120 S300 70 262 40" />
        <path className="flow slow" d="M330 120 L392 40 M262 40 L392 40 M330 120 L230 120" />
      </g>
      {[[330, 120, 7], [262, 40, 6], [392, 40, 6], [230, 120, 5]].map(([x, y, r], i) => (
        <g key={i}>
          <circle className="ping" style={{ animationDelay: `${i * 0.6}s` }} cx={x} cy={y} r={r} fill="none" stroke={C.teal} strokeWidth="2" />
          <circle cx={x} cy={y} r={r} fill={i === 0 ? C.teal : "#16245a"} stroke={C.teal} strokeWidth="2" />
        </g>
      ))}
      {/* far city line */}
      <path d="M0 300 h40 v-30 h28 v18 h30 v-44 h24 v56 h40 v-22 h34 v40 h60 v-64 h22 v64 h70 v-30 h36 v-20 h30 v50 h60 v-36 h30 v38 h56 v40 H0z" fill="#1b2a66" />
      {/* ship passing behind the yard */}
      <g className="sail">
        <polygon points="-150,322 -20,322 -36,340 -134,340" fill="#22337a" />
        <rect x="-128" y="308" width="22" height="14" fill={C.red} opacity="0.85" />
        <rect x="-104" y="308" width="22" height="14" fill={C.teal} opacity="0.85" />
        <rect x="-80" y="308" width="22" height="14" fill={C.blue} />
        <rect x="-52" y="296" width="14" height="26" fill="#dfe4f7" opacity="0.8" />
      </g>
      {/* quay */}
      <polygon points="0,376 600,376 600,470 0,470" fill="#0e1840" />
      <polygon points="0,376 600,376 600,386 0,386" fill="#22337a" />
      {/* shadows */}
      <polygon points="30,376 572,376 600,392 58,392" fill="#070d24" opacity="0.6" />
      {rows.map((r, i) => (
        <g key={i} className="drop" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
          <Box {...r} />
        </g>
      ))}
      {/* gantry crane */}
      <g fill="#dfe4f7">
        <rect x="86" y="70" width="10" height="306" />
        <rect x="506" y="70" width="10" height="306" />
        <rect x="70" y="62" width="462" height="16" rx="3" />
        <rect x="70" y="78" width="462" height="4" fill="#9aa5d6" />
      </g>
      {/* trolley + scanner, sliding along the beam */}
      <g className="scan">
        <rect x="150" y="80" width="46" height="18" rx="3" fill={C.sun} />
        <polygon points="160,98 186,98 240,214 106,214" fill="url(#beam)" />
        <line x1="173" y1="98" x2="173" y2="150" stroke="#dfe4f7" strokeWidth="2" />
      </g>
      {/* checked container outline */}
      <rect className="march" x="296" y="218" width="126" height="54" rx="4" fill="none" stroke={C.sun} strokeWidth="3" strokeDasharray="8 6" />
      <g transform="translate(410 196)">
        <g className="pop">
          <circle r="16" fill={C.sun} />
          <path d="M-7 0 l5 5 l9 -10" stroke={C.navy} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
};

/* Small cover art per project, drawn from the project's subject. */
const Cover = ({ kind }: { kind: string }) => {
  const s = "rgb(11 20 51 / 0.85)";
  const art: Record<string, JSX.Element> = {
    line: (
      <g>
        <rect x="0" y="80" width="600" height="10" fill={s} />
        <g className="belt">
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={-60 + i * 90} y={i % 4 === 2 ? 46 : 52} width="56" height={i % 4 === 2 ? 34 : 28} rx="4" fill={i % 4 === 2 ? C.red : s} />
          ))}
        </g>
        <path d="M318 0 v30" stroke={s} strokeWidth="4" />
        <circle cx="318" cy="30" r="9" fill={s} />
        <polygon className="blink" points="312,38 324,38 350,80 286,80" fill="#fff" opacity="0.35" />
      </g>
    ),
    doc: (
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${60 + i * 150} ${18 + i * 6})`}>
            <rect width="110" height="120" rx="6" fill={s} />
            <polygon className={i === 1 ? "pulse" : undefined} points="70,22 90,52 50,52" fill={i === 1 ? C.red : "#fff"} />
            {[66, 80, 94].map((y) => <rect key={y} x="16" y={y} width={78 - (y % 3) * 8} height="6" rx="3" fill="#fff" opacity="0.5" />)}
          </g>
        ))}
        <rect className="sweep" x="40" y="0" width="520" height="4" fill={C.navy} />
      </g>
    ),
    map: (
      <g fill="none" stroke={s} strokeWidth="5" strokeLinecap="round">
        <path d="M-10 100 C120 40 200 120 320 60 S520 20 620 70" />
        <path className="dash" d="M80 130 L180 0" strokeDasharray="10 9" />
        <path className="dash" d="M400 130 L460 0" strokeDasharray="14 8" />
        <circle className="ping" cx="320" cy="60" r="12" stroke={C.navy} strokeWidth="3" />
        <circle cx="320" cy="60" r="12" fill={C.navy} />
        <circle cx="460" cy="38" r="8" fill={s} />
      </g>
    ),
    shield: (
      <g>
        {Array.from({ length: 30 }, (_, i) => {
          const hot = [4, 17, 23].includes(i);
          return (
            <rect key={i} className={hot ? "blink" : undefined} style={hot ? { animationDelay: `${(i % 5) * 0.4}s` } : undefined} x={20 + (i % 10) * 58} y={14 + Math.floor(i / 10) * 34} width="44" height="22" rx="4" fill={hot ? C.navy : s} opacity={hot ? 1 : 0.85} />
          );
        })}
        <rect className="radar" x="0" y="0" width="6" height="130" fill="#fff" opacity="0.6" />
      </g>
    ),
    bars: (
      <g>
        {[60, 90, 45, 100, 70, 85, 55, 95].map((h, i) => (
          <rect key={i} className="grow" style={{ animationDelay: `${i * 0.18}s` }} x={40 + i * 68} y={120 - h} width="40" height={h} rx="4" fill={i === 3 ? C.navy : s} opacity={i === 3 ? 1 : 0.7} />
        ))}
      </g>
    ),
    cross: (
      <g>
        <path className="dash" d="M0 70 h200 M400 70 h200" stroke={s} strokeWidth="4" strokeDasharray="6 10" />
        <g className="beat">
          <rect x="270" y="20" width="60" height="100" rx="8" fill={s} />
          <rect x="250" y="40" width="100" height="60" rx="8" fill={s} />
        </g>
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 600 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {art[kind]}
    </svg>
  );
};

const look = [
  { c: C.teal, kind: "line", big: true },
  { c: C.sun, kind: "doc", big: true },
  { c: C.blue, kind: "map" },
  { c: C.red, kind: "shield" },
  { c: C.teal, kind: "bars" },
  { c: C.sun, kind: "cross" },
];
const skillColours = [C.teal, C.blue, C.sun, C.red];
const awardBig = ["1st", "3rd", "Winner"];
const awardColours = [C.sun, C.teal, C.red];

const Index = () => (
  <div className="site">
    <header className="nav">
      <div className="wrap">
        <a className="mark" href="#top"><i />{profile.name}</a>
        <ul>
          {["About", "Experience", "Work", "Skills", "Contact"].map((n) => (
            <li key={n}><a href={`#${n.toLowerCase()}`}>{n}</a></li>
          ))}
        </ul>
      </div>
    </header>

    <main id="top">
      <section className="band hero">
        <div className="wrap">
          <div>
            <span className="now"><b />{profile.current.title} at {profile.current.company}</span>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}, {profile.location}</p>
            <p className="pitch">{profile.pitch}</p>
            <div className="cta">
              <a className="btn main" href={`mailto:${profile.email}`}><Mail />Get in touch</a>
              <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin />LinkedIn</a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noopener noreferrer"><Github />GitHub</a>
            </div>
          </div>
          <Yard />
          <div className="facts">
            <div><strong>+17%</strong><span>Investment championship, 1st place</span></div>
            <div><strong>3–4 → 10–15</strong><span>DG declarations a day</span></div>
            <div><strong>MSc</strong><span>Decision analysis, Stockholm</span></div>
            <div><strong>SIH 2023</strong><span>National hackathon winner</span></div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="track">
          {[0, 1].map((k) => (
            <span key={k}>
              {["Claude API", "AI agents", "RAG", "MCP", "FastAPI", "React", "Next.js", "PostgreSQL", "Docker", "GCP", "Vertex AI", "Decision analysis"].map((t) => (
                <em key={t}>{t}</em>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section id="about" className="band about">
        <div className="wrap">
          <blockquote>I like AI that has to be checked, signed and trusted, not just demoed.</blockquote>
          <div className="copy">{about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
        </div>
      </section>

      <section id="experience" className="band">
        <div className="wrap">
          <div className="head">
            <h2>Experience</h2>
            <p>Client-facing engineering, product ownership and a start in real freight operations.</p>
          </div>
          <ol className="roles">
            {experience.map((r) => (
              <li key={r.company}>
                <div className="when"><b>{r.period}</b>{r.place}</div>
                <div>
                  <h3>{r.title} <span>· {r.company}</span></h3>
                  <p>{r.summary}</p>
                  {r.stack && <ul className="chips">{r.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="work" className="band work">
        <div className="wrap">
          <div className="head">
            <h2>Selected work</h2>
            <p>Personal and university projects. The newest ones are private while they mature; demos on request.</p>
          </div>
          <div className="grid">
            {projects.map((p, i) => {
              const l = look[i % look.length];
              const inner = (
                <>
                  <div className="swatch"><Cover kind={l.kind} /></div>
                  <h3>{p.name}</h3>
                  <p className="tag">{p.tagline}</p>
                  <p>{p.description}</p>
                  <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                  <div className="foot">
                    <span>{p.note ?? "View code on GitHub"}</span>
                    {p.link && <ArrowUpRight />}
                  </div>
                </>
              );
              const props = {
                className: `card${l.big ? " big" : ""}`,
                style: { "--c": l.c } as React.CSSProperties,
                onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                },
              };
              return p.link ? (
                <a key={p.name} href={p.link} target="_blank" rel="noopener noreferrer" {...props}>{inner}</a>
              ) : (
                <article key={p.name} {...props}>{inner}</article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills" className="band">
        <div className="wrap">
          <div className="head">
            <h2>Toolkit</h2>
            <p>What I reach for, from the model layer to the database and the product decisions around them.</p>
          </div>
          <div className="skills">
            {skills.map((g, i) => (
              <div key={g.group} style={{ "--c": skillColours[i] } as React.CSSProperties}>
                <h3>{g.group}</h3>
                <ul className="chips">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="langs">Languages: {languages}</p>
        </div>
      </section>

      <section className="band work">
        <div className="wrap split">
          <div>
            <h2>Education</h2>
            <ul className="edu">
              {education.map((e) => (
                <li key={e.degree}><b>{e.degree}</b><span>{e.school} · {e.detail} · {e.period}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Awards</h2>
            <ul className="awards">
              {awards.map((a, i) => (
                <li key={a.title} style={{ "--c": awardColours[i] } as React.CSSProperties}>
                  <strong>{awardBig[i]}</strong>
                  <p>{a.title.replace(/, (1st|3rd) place|, winner/i, "")} <small>{a.year} · {a.detail}</small></p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="band contact">
        <div className="wrap">
          <h2>Have a problem AI should take off someone's desk? Let's talk.</h2>
          <div className="links">
            <a href={`mailto:${profile.email}`}>{profile.email}<Mail /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<Linkedin /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub<Github /></a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span>{profile.location}</span>
    </footer>
  </div>
);

export default Index;
