import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Layers,
  Sparkles,
  Terminal,
  TrendingUp,
  Tv,
  Users,
} from "lucide-react";
import {
  CONTACT_LINKS,
  HERO_METRICS,
  MEDIA_HOUSES,
  PROJECTS,
  SERVICES,
  STORY_CHAPTERS,
} from "@/data/portfolio";
import { FaqAccordion } from "@/components/faq-accordion";
import { ContactSection } from "@/components/contact-section";

function ServiceIcon({ icon }: { icon: "tv" | "users" | "sparkles" }) {
  if (icon === "tv") return <Tv className="h-5 w-5" />;
  if (icon === "users") return <Users className="h-5 w-5" />;
  return <Sparkles className="h-5 w-5" />;
}

export default function HomePage() {
  return (
    <div className="space-y-20 sm:space-y-28 pb-24">
      {/* CHAPTER 01: INTRODUCTION (HERO) */}
      <section className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.03] text-zinc-950 dark:text-white"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-4xl space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-zinc-100/80 px-3 py-1.5 font-mono text-xs text-zinc-800 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>AVAILABLE FOR CONSULTING &amp; CHANNEL GROWTH</span>
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-zinc-950 dark:text-white">
                Ravi Verma —<br />
                Creator Growth &amp; Monetisation.
              </h1>
              <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
                From Jehanabad, Bihar to 16 years in New Delhi—evolving from network
                &amp; Apple engineering to leading Video SEO at India&apos;s top media
                houses, and now partnering with creators to scale audience and revenue.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="#story"
                className="inline-flex items-center gap-2 rounded-md bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition-all duration-150 hover:bg-zinc-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:ring-white"
              >
                <span>Read the Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={CONTACT_LINKS.consultation}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-transparent px-5 py-3 text-sm font-medium text-zinc-950 transition-all duration-150 hover:bg-zinc-100 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-900 dark:focus-visible:ring-white"
              >
                <span>Book a Discovery Call</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <span>NEW DELHI, IN</span>
              <span aria-hidden="true">•</span>
              <span>FORMERLY: {MEDIA_HOUSES.join(" · ")}</span>
            </div>
          </div>

          {/* Focused 4-Metric Proof Strip */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-10 dark:border-zinc-800/80 lg:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                  {metric.value}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 02: THE STORY (NARRATIVE TIMELINE) */}
      <section id="story" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              <BookOpen className="h-4 w-4" />
              <span>The Story</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Sixteen years of building, learning &amp; scaling.
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Every chapter added a new layer—from hardware &amp; network reliability
              to newsroom-scale Video SEO, independent digital products, and mentoring
              hundreds of creators.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="relative space-y-6 border-l border-zinc-200 pl-6 sm:pl-8 dark:border-zinc-800">
              {STORY_CHAPTERS.map((item) => (
                <article
                  key={item.chapter}
                  className="relative rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 backdrop-blur-sm transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:hover:border-zinc-700/80"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[39px] top-7 h-2.5 w-2.5 rounded-full border-2 border-[#fafafa] bg-zinc-950 dark:border-[#070709] dark:bg-white"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                      CHAPTER {item.chapter} • {item.period}
                    </span>
                    {item.highlight && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                        {item.highlight}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.narrative}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 03: SELECTED WORK & OUTCOMES */}
      <section id="projects" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            <TrendingUp className="h-4 w-4" />
            <span>Selected Work</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Verified growth &amp; revenue case studies
          </h2>
          <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Real outcomes across enterprise newsrooms, creator retainers, owned media
            pages, and digital products. Results vary with effort and consistency.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 backdrop-blur-sm transition-all duration-150 hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:hover:border-zinc-700/80 dark:focus-visible:ring-white"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {project.category} • {project.period}
                  </span>
                  {project.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold tracking-tight text-zinc-950 group-hover:underline dark:text-white">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-800/80">
                <span className="font-mono text-xs font-semibold text-zinc-950 dark:text-white">
                  {project.impactMetric}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-600 transition-transform duration-150 group-hover:translate-x-0.5 dark:text-zinc-400">
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CHAPTER 04: SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            <Layers className="h-4 w-4" />
            <span>How We Can Work Together</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Focused advisory, management &amp; training
          </h2>
          <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Whether you want your channels managed end-to-end or prefer live 1-on-1
            mentorship in simple Hindi, every engagement starts with a clear roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 backdrop-blur-sm transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:hover:border-zinc-700/80"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className="rounded-full border border-zinc-200 bg-zinc-100/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                    {service.priceTag}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-1">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-800/80">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {service.metaLabel}
                </span>
                <a
                  href={service.ctaHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-950 hover:underline dark:text-white"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CHAPTER 05: CREDENTIALS & FAQS */}
      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="faq" className="space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            <Terminal className="h-4 w-4" />
            <span>Credentials &amp; FAQs</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Background &amp; common questions
          </h2>
        </div>

        <FaqAccordion />
      </section>

      {/* CONTACT / CTA */}
      <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ContactSection />
      </section>
    </div>
  );
}
