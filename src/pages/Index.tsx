import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import {
  about,
  awards,
  education,
  experience,
  languages,
  profile,
  projects,
  skills,
} from "@/content";

const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const Tag = ({ children }: { children: ReactNode }) => (
  <li className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[12px] text-muted-foreground">
    {children}
  </li>
);

const Section = ({ id, label, children }: { id: string; label: string; children: ReactNode }) => (
  <section id={id} className="scroll-mt-20 border-t border-border py-16 md:py-20">
    <div className="grid gap-8 md:grid-cols-[180px_1fr] md:gap-12">
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </h2>
      <div>{children}</div>
    </div>
  </section>
);

const Index = () => {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <a href="#top" className="font-semibold tracking-tight">
            {profile.name}
          </a>
          <nav className="hidden gap-6 text-sm text-muted-foreground sm:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-20 md:py-28">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {profile.current.title} at {profile.current.company}
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
            {profile.name}
            <span className="block text-muted-foreground">{profile.role}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {profile.pitch}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" /> Get in touch
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <span className="inline-flex items-center gap-1.5 px-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> {profile.location}
            </span>
          </div>
        </section>

        <Section id="about" label="About">
          <div className="max-w-2xl space-y-4 text-[17px] leading-relaxed">
            {about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="experience" label="Experience">
          <ol className="space-y-10">
            {experience.map((r) => (
              <li key={r.company}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {r.title} <span className="font-normal text-muted-foreground">· {r.company}</span>
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">{r.period}</span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{r.place}</p>
                <p className="mt-3 max-w-2xl leading-relaxed">{r.summary}</p>
                {r.stack && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {r.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" label="Projects">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => {
              const body = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold tracking-tight">{p.name}</h3>
                      <p className="mt-0.5 text-sm text-primary">{p.tagline}</p>
                    </div>
                    {p.link && (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                    )}
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </ul>
                  {p.note && <p className="mt-4 text-xs text-muted-foreground">{p.note}</p>}
                </>
              );
              const cls =
                "group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors";
              return p.link ? (
                <a
                  key={p.name}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cls} hover:border-foreground/30`}
                >
                  {body}
                </a>
              ) : (
                <article key={p.name} className={cls}>
                  {body}
                </article>
              );
            })}
          </div>
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            More on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Section>

        <Section id="skills" label="Skills">
          <dl className="space-y-5">
            {skills.map((g) => (
              <div key={g.group} className="grid gap-2 sm:grid-cols-[160px_1fr]">
                <dt className="text-sm font-medium">{g.group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
            <div className="grid gap-2 sm:grid-cols-[160px_1fr]">
              <dt className="text-sm font-medium">Languages</dt>
              <dd className="text-sm text-muted-foreground">{languages}</dd>
            </div>
          </dl>
        </Section>

        <Section id="education" label="Education">
          <ul className="space-y-6">
            {education.map((e) => (
              <li key={e.degree} className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-semibold tracking-tight">{e.degree}</h3>
                  <p className="text-sm text-muted-foreground">
                    {e.school} · {e.detail}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">{e.period}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="awards" label="Awards">
          <ul className="space-y-4">
            {awards.map((a) => (
              <li key={a.title} className="grid gap-1 sm:grid-cols-[60px_1fr]">
                <span className="font-mono text-xs leading-6 text-muted-foreground">{a.year}</span>
                <div>
                  <p className="font-medium">{a.title}</p>
                  <p className="text-sm text-muted-foreground">{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" label="Contact">
          <p className="max-w-xl text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
            Working on something where AI has to hold up in the real world? I'd like to hear about it.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              <Mail className="h-4 w-4" /> {profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl justify-between px-6 py-8 text-sm text-muted-foreground">
          <span>© {year} {profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
