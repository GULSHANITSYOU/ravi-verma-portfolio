import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import { CONTACT_LINKS, PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Case Study Not Found | Ravi Verma" };
  }
  return {
    title: `${project.title} — Case Study | Ravi Verma`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 space-y-12 pb-24">
      <div className="space-y-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Selected Work</span>
        </Link>

        <div className="space-y-4 border-b border-zinc-200 pb-8 dark:border-zinc-800/80">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              {project.category} • {project.period}
            </span>
            {project.verified && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                <span>Verified Outcome</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white">
            {project.title}
          </h1>
          <p className="font-mono text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            {project.subtitle}
          </p>
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Outcomes Grid */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          <Terminal className="h-4 w-4" />
          <span>Documented Outcomes</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.outcomes.map((outcome) => (
            <div
              key={outcome.label}
              className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-950/60"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {outcome.label}
              </p>
              <p className="mt-1.5 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {outcome.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem & Strategy */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 dark:border-zinc-800/80 dark:bg-zinc-950/60 space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Context & Challenge
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.problem}
          </p>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 dark:border-zinc-800/80 dark:bg-zinc-950/60 space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Execution & Strategy
          </h2>
          <ul className="space-y-3">
            {project.strategy.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.recognition && (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Appreciation & Recognition
          </p>
          <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">
            {project.recognition}
          </p>
        </div>
      )}

      {/* CTA */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8 dark:border-zinc-800/80 dark:bg-zinc-950/60">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
            Want to apply this playbook to your channel?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Results vary with effort and consistency. Book a 1-on-1 call to discuss your goals.
          </p>
        </div>
        <a
          href={CONTACT_LINKS.consultation}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:bg-zinc-800 active:scale-95 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          <span>Book Consultation</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
