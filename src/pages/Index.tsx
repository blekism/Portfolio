import { Link } from "react-router-dom";
import {
  Download,
  Github,
  Linkedin,
  Mail,
  Globe,
  Smartphone,
  ArrowUpRight,
  Sparkles,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import {
  projects,
  skills,
  experience,
  currentlyLearning,
  certifications,
  stats,
  services,
  contact,
} from "../lib/portfolio-data";
import { Reveal } from "../services/reveal";
import { CountStat } from "../services/countstat";
import { GitHubCalendar } from "react-github-calendar";
import resume from "../assets/Laviano-Resume-SE.pdf";
import { useEffect } from "react";

const serviceIcons = { Globe, Smartphone } as const;

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/80 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          className="font-display text-lg font-semibold tracking-tight text-foreground"
        >
          Blek<span className="text-gradient-primary">.</span>dev
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#about" className="transition-colors hover:text-foreground">
            About
          </a>
          <a href="#work" className="transition-colors hover:text-foreground">
            Work
          </a>
          <a href="#skills" className="transition-colors hover:text-foreground">
            Skills
          </a>
          <a href="#experience" className="transition-colors hover:text-foreground">
            Experience
          </a>
          <a href="#contact" className="transition-colors hover:text-foreground">
            Contact
          </a>
        </nav>
        <a
          href={`mailto:${contact.email}`}
          className="neo-button hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-foreground md:inline-flex"
        >
          <Mail className="size-4 text-primary-soft" /> Get in touch
        </a>
      </div>
    </header>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-primary-soft">
      <span className="h-px w-8 bg-primary/70" />
      {children}
    </div>
  );
}

function Hero() {
  return (
    <section id="about" className="relative overflow-hidden pb-18 pt-32">
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black,transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 lg:gap-14">
        <Reveal>
          <SectionLabel>About me</SectionLabel>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">
            Building With <span className="text-gradient-primary">Purpose</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I'm Blake — a full-stack developer with the intent to deliver quality
            apps. I care about fast load times, calm interfaces, and code that
            other engineers want to read on a Monday morning.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={resume}
              download="Laviano-Resume-SE.pdf"
              className="neo-button inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
            >
              <Download className="size-4" /> Download CV
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
            >
              View selected work <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="flex justify-center md:justify-end">
          <ProfileFrame />
        </Reveal>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl px-6">
        <Reveal className="mb-18">
          <div className="grid grid-cols-2 gap-6 border-t border-border/70 pt-10 sm:grid-cols-4">
            {stats.map((s) => (
              <CountStat key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </Reveal>

        <div className="mt-10 rounded-[1.5rem] border border-border/80 bg-surface/80 p-5 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.22)]">
          <GitHubCalendar
            username="blekism"
            colorScheme="light"
            blockSize={14}
            blockMargin={4}
            fontSize={13}
            theme={{
              light: [
                "oklch(0.95 0.01 220)",
                "oklch(0.90 0.03 220)",
                "oklch(0.82 0.06 220)",
                "oklch(0.73 0.09 220)",
                "oklch(0.64 0.12 196)",
              ],
              dark: [
                "oklch(0.96 0.01 220)",
                "oklch(0.90 0.03 220)",
                "oklch(0.82 0.06 220)",
                "oklch(0.73 0.09 220)",
                "oklch(0.64 0.12 196)",
              ],
            }}
          />
        </div>
      </div>
    </section>
  );
}

function ProfileFrame() {
  return (
    <div className="relative w-full max-w-[540px]">
      <div className="absolute -inset-6 rounded-full bg-[var(--gradient-radial-primary)] blur-3xl animate-pulse-glow" />
      <div className="relative flex flex-col gap-5">
        <div className="terminal-window">
          <div className="terminal-topbar">
            <span className="terminal-dot bg-[#ff5f57]" />
            <span className="terminal-dot bg-[#ffbd2e]" />
            <span className="terminal-dot bg-[#28c840]" />
            <span className="ml-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              profile
            </span>
          </div>
          <div className="terminal-body">
            <div className="text-primary-soft">
              <span className="typing-line delayed-1">$ whoami</span>
            </div>
            <div className="mt-2 text-sm font-medium text-foreground">
              <span className="typing-line delayed-2">Cristian Blake Laviano</span>
            </div>
            <div className="mt-3 text-primary-soft">
              <span className="typing-line delayed-3">$ role</span>
            </div>
            <div className="mt-2 text-sm text-foreground">
              <span className="typing-line delayed-4">Full Stack · Remote</span>
            </div>
            <div className="mt-3 text-primary-soft">
              <span className="typing-line delayed-5">$ status</span>
            </div>
            <div className="mt-2 text-sm text-foreground">
              <span className="typing-line delayed-6">Available for selected projects</span>
            </div>
            <div className="mt-4 border-t border-border/70 pt-3 text-[11px] leading-relaxed text-muted-foreground">
              I'm Blake — a full-stack developer with the intent to deliver quality
              apps. I care about fast load times, calm interfaces, and code that
              other engineers want to read on a Monday morning.
            </div>
          </div>
        </div>

        <div className="terminal-window">
          <div className="terminal-topbar">
            <span className="terminal-dot bg-[#ff5f57]" />
            <span className="terminal-dot bg-[#ffbd2e]" />
            <span className="terminal-dot bg-[#28c840]" />
            <span className="ml-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              portrait
            </span>
          </div>
          <div className="terminal-body p-0">
            <img
              src={profileImg}
              alt="Portrait of Blake"
              className="block h-[260px] w-full object-cover sm:h-[310px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Services() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel>What I do</SectionLabel>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold max-w-3xl">
            Focused craft across{" "}
            <span className="text-gradient-primary">web and mobile</span>.
          </h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon as keyof typeof serviceIcons];
            return (
              <Reveal key={s.title} delay={i * 100}>
                <article className="card-interactive group relative h-full rounded-3xl border border-border bg-surface p-8 overflow-hidden">
                  <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-surface-elevated border border-border">
                    <Icon className="size-6 text-primary-soft" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {s.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel>Technical skills</SectionLabel>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold">
            The toolkit I reach for.
          </h2>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Object.entries(skills).map(([group, list], i) => (
            <Reveal key={group} delay={i * 80}>
              <div className="card-interactive h-full rounded-3xl border border-border bg-surface p-6">
                <div className="text-xs font-mono uppercase tracking-widest text-primary-soft">
                  {group}
                </div>
                <ul className="mt-4 space-y-2">
                  {list.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm">
                      <span className="size-1.5 rounded-full bg-primary/70" />{" "}
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <SectionLabel>Featured projects</SectionLabel>
              <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold">
                Selected <span className="text-gradient-primary">work</span>.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md">
              A small set of products I've designed and built end-to-end. Click
              any card to read the case study.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <Link
                to={`/projects/${p.slug}`}
                className="card-interactive group block rounded-3xl border border-border bg-surface overflow-hidden"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={p.logo}
                    alt={`${p.title} logo`}
                    loading="lazy"
                    width={768}
                    height={768}
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/60 backdrop-blur px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-primary-soft border border-border/60">
                    {p.category}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                    <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
                    {p.tagline}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-[1fr,1.4fr] gap-12">
        <Reveal>
          <SectionLabel>Experience</SectionLabel>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold">
            Where I've <span className="text-gradient-primary">worked</span>.
          </h2>
          <p className="mt-5 text-muted-foreground">
            A timeline of full-time roles and internships, in reverse
            chronological order.
          </p>
        </Reveal>

        <ol className="relative border-l border-border/70 pl-6 space-y-8">
          {experience.map((e, i) => (
            <Reveal key={e.company} as="li" delay={i * 80} className="relative">
              <span className="absolute -left-[31px] top-1.5 size-3 rounded-full bg-primary shadow-[0_0_0_4px_oklch(0.63_0.24_25_/_0.2)]" />
              <div className="card-interactive rounded-2xl border border-border bg-surface p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{e.role}</h3>
                  <span className="text-xs font-mono text-muted-foreground">
                    {e.period}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-primary-soft">
                  <Briefcase className="size-4" />
                  <span className="text-sm">{e.company}</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {e.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel>Currently learning</SectionLabel>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold">
            <Sparkles className="inline size-8 text-primary mb-2" /> Always a
            beginner at something.
          </h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {currentlyLearning.map((l, i) => (
            <Reveal key={l.title} delay={i * 80}>
              <div className="card-interactive h-full rounded-3xl border border-border bg-surface p-6">
                <div className="text-xs font-mono uppercase tracking-widest text-primary-soft">
                  In progress
                </div>
                <h3 className="mt-2 text-xl font-semibold">{l.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {l.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel>Certifications</SectionLabel>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold">
            <GraduationCap className="inline size-8 text-primary mb-2" />{" "}
            Verified credentials.
          </h2>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <article className="card-interactive h-full rounded-3xl border border-border bg-surface p-6 text-center">
                <div className="relative mx-auto size-32 flex items-center justify-center">
                  <div className="absolute inset-0 bg-[var(--gradient-radial-primary)] blur-xl opacity-70" />
                  <img
                    src={c.badge}
                    alt={`${c.title} badge`}
                    loading="lazy"
                    width={256}
                    height={256}
                    className="relative size-32 object-contain"
                  />
                </div>
                <h3 className="mt-5 text-base font-semibold">{c.title}</h3>
                <p className="mt-1 text-xs font-mono text-muted-foreground">
                  Issued {c.issued}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="relative rounded-3xl border border-border bg-surface overflow-hidden p-10 md:p-14 text-center">
            <div className="absolute -inset-x-20 -top-20 h-60 bg-[var(--gradient-radial-primary)] blur-3xl opacity-60" />
            <div className="relative">
              <SectionLabel>Contact</SectionLabel>
              <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold">
                Got something to{" "}
                <span className="text-gradient-primary">build</span>?
              </h2>
              <p className="mt-5 text-muted-foreground max-w-lg mx-auto">
                I'm available for freelance work and full-time roles. The
                fastest way to reach me is email.
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Mail className="size-4" /> {contact.email}
              </a>
              <div className="mt-8 flex items-center justify-center gap-3">
                {[
                  { href: contact.github, Icon: Github, label: "GitHub" },
                  { href: contact.linkedin, Icon: Linkedin, label: "LinkedIn" },
                  // { href: contact.twitter, Icon: Twitter, label: "Twitter" },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface-elevated hover:border-primary/60 hover:text-primary transition-colors"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto max-w-6xl px-6 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>
          © {new Date().getFullYear()} Blake Laviano. All rights reserved.
        </div>
        <div className="font-mono text-xs">Built with Love · ECO LENTO</div>
      </div>
    </footer>
  );
}

export default function Index() {
  useEffect(() => {
    const logVisit = async () => {
      await fetch(
        "https://fbakfyzpwfpgemczounp.supabase.co/functions/v1/rapid-function",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            screensize: `${window.screen.width}x${window.screen.height}`,
            referrer: document.referrer || null,
            page_url: window.location.href,
          }),
        },
      );
    };
    logVisit();
  }, []);

  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <Services />
      <Work />
      <Skills />
      <Experience />
      <Certifications />
      <Learning />
      <Contact />
      <Footer />
    </main>
  );
}
