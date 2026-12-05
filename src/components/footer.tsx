import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/navbar";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-900 dark:bg-black transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <BrandMark />
            </Link>
            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Digital Growth Consultant, Trainer & Business Coach based in New Delhi.
              16+ years across media, tech, YouTube & Facebook monetisation, AI content
              workflows, and digital products.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>AVAILABLE FOR RETAINERS & 1-ON-1 COACHING</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                Work
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <li>
                  <Link href="/#projects" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                    Selected Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/projects/times-now-navbharat" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                    Times Now Navbharat
                  </Link>
                </li>
                <li>
                  <Link href="/projects/ujjawal-trivedi-growth" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                    Ujjawal Trivedi (68M+)
                  </Link>
                </li>
                <li>
                  <Link href="/projects/shravee-entertainment" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                    Shravee Entertainment
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                About
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <li>
                  <Link href="/#services" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                    Services & Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                    Experience (2008–2026)
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                    FAQs & Process
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                    Book Consultation
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                Connect
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <li>
                  <a
                    href="https://superprofile.bio/bookings/digitalarvee"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <span>Book 1-on-1</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/917827113968"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/rveerma/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/digitaltechravi"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/share/1G4RXzCzQx/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-200 pt-8 font-mono text-xs text-zinc-500 dark:border-zinc-900 dark:text-zinc-400 sm:flex-row sm:items-center">
          <p>© 2026 RAVI VERMA. ALL RIGHTS RESERVED.</p>
          <p>RESULTS VARY WITH EFFORT AND CONSISTENCY.</p>
        </div>
      </div>
    </footer>
  );
}
