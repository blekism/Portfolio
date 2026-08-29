import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Github,
  ExternalLink,
  Blocks,
  Building2,
  MessageSquare,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { projects } from "../lib/portfolio-data";
import { Reveal } from "../services/reveal";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;

  return (
    <main className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <Link
          to="/"
          className="neo-button inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
      </div>

      <section className="mx-auto mt-8 grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <div className="neo-panel relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <div className="absolute -inset-10 bg-[var(--gradient-radial-primary)] blur-3xl opacity-50" />
            <img
              src={project.logo}
              alt={`${project.title} logo`}
              width={900}
              height={700}
              className="relative size-full object-cover"
            />
          </div>

          {project.screenshots.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {project.screenshots.map((s, i) => (
                <div
                  key={i}
                  className="card-interactive aspect-[4/3] overflow-hidden rounded-2xl"
                >
                  <img
                    src={s.src}
                    alt={s.alt}
                    loading="lazy"
                    width={400}
                    height={300}
                    className="size-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal delay={100}>
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest">
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary-soft">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-muted-foreground">
              <Calendar className="size-3.5" />
              {project.year}
            </span>
          </div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.tagline}
          </p>

          <div className="mt-10">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <Blocks className="size-5 text-primary-soft" /> Tech Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-foreground/90"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {project.builtFor && (
            <div className="mt-10 border-t border-border/70 pt-8">
              <h2 className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground">
                <Building2 className="size-4" /> Built for
              </h2>
              <div className="card-interactive mt-4 flex items-center justify-between gap-4 rounded-[1.5rem] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-elevated text-sm font-semibold text-primary-soft">
                    {project.builtFor.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold">{project.builtFor.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {project.builtFor.description}
                    </div>
                  </div>
                </div>
                <a
                  href={project.builtFor.url}
                  target="_blank"
                  rel="noreferrer"
                  className="neo-button inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground"
                >
                  Visit <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="neo-button inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              <ExternalLink className="size-4" /> Live site
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
            >
              <Github className="size-4" /> Repository
            </a>
          </div>
        </Reveal>
      </section>

      <div className="mx-auto max-w-6xl px-6 pt-10 pb-20">
        <div className="mt-20 grid md:grid-cols-2 gap-x-12 gap-y-12">
          <DetailBlock label="Problem" body={project.problem} />
          <DetailBlock label="Solution" body={project.solution} />
          <DetailBlock label="My Role" body={project.role} />
          <div>
            <Label>Challenges</Label>
            <ul className="mt-3 space-y-2.5">
              {project.challenges.map((c) => (
                <li
                  key={c}
                  className="flex gap-3 text-muted-foreground leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-pink shrink-0" />{" "}
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {project.liveDemoEmbed && (
          <Reveal>
            <div className="mt-8">
              <div className="flex items-center justify-between">
                <Label>Live demo</Label>
                <a
                  href={project.liveDemoEmbed}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  Open in new tab <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-4 rounded-2xl border border-border bg-surface/60 overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border bg-surface-elevated/40">
                  <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
                  <span className="ml-3 text-xs font-mono text-muted-foreground truncate">
                    {project.liveDemoEmbed}
                  </span>
                </div>
                <iframe
                  src={project.liveDemoEmbed}
                  title={`${project.title} live demo`}
                  loading="lazy"
                  className="w-full aspect-video bg-background"
                />
              </div>
            </div>
          </Reveal>
        )}
      </div>

      {/* User Reviews */}
      {project.reviews && project.reviews.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 mt-16">
          <Reveal>
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              <MessageSquare className="size-5 text-primary" /> User Reviews
            </h2>
          </Reveal>
          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.reviews.map((r, i) => (
              <Reveal key={i} delay={i * 80}>
                <article className="card-interactive h-full rounded-2xl border border-border bg-surface p-5">
                  {r.rating && (
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`size-4 ${idx < r.rating! ? "fill-primary text-primary" : "text-muted-foreground/30"}`}
                        />
                      ))}
                    </div>
                  )}
                  <p className="mt-3 text-sm text-foreground/90 leading-relaxed">
                    "{r.body}"
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="size-9 rounded-full bg-surface-elevated border border-border flex items-center justify-center text-xs font-semibold text-primary-soft">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{r.name}</div>
                      {r.handle && (
                        <div className="text-xs text-muted-foreground">
                          {r.handle}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-primary-soft">
      <span className="h-px w-6 bg-primary/70" /> {children}
    </div>
  );
}

function DetailBlock({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <Label>{label}</Label>
      <p className="mt-3 text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}
