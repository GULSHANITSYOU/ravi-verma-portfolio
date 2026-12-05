"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_LINKS = [
  { label: "Story", href: "/#story" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

export function BrandMark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-black transition-colors duration-200">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M2.5 13V3H8.75C10.8211 3 12.5 4.45507 12.5 6.25C12.5 7.64995 11.4773 8.84276 10.0431 9.29945L13.5 13H10.5L7.45 9.6H4.75V13H2.5ZM4.75 7.6H8.5C9.4665 7.6 10.25 6.99558 10.25 6.25C10.25 5.50442 9.4665 4.9 8.5 4.9H4.75V7.6Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="text-sm font-bold uppercase tracking-widest">
        <span className="text-zinc-950 dark:text-white">RAVI</span>{" "}
        <span className="text-zinc-500 dark:text-zinc-400">VERMA</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 80 && currentY > lastScrollY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-16 border-b border-zinc-200 bg-white/80 backdrop-blur-md transition-transform duration-300 ease-in-out dark:border-zinc-800/80 dark:bg-black/80 ${
          hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white"
            aria-label="Ravi Verma Home"
          >
            <BrandMark />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isProjectsRoute =
                item.label === "Projects" && pathname.startsWith("/projects");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white rounded-sm ${
                    isProjectsRoute
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/projects/ujjawal-trivedi-growth"
              className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100/80 px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-900 transition-all duration-150 hover:border-zinc-300 hover:bg-zinc-200/80 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:focus-visible:ring-white sm:inline-flex"
            >
              <span>Latest Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-all duration-150 hover:bg-zinc-100 hover:text-zinc-950 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white dark:focus-visible:ring-white md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/90 p-6 text-white backdrop-blur-lg md:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2.5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 13V3H8.75C10.8211 3 12.5 4.45507 12.5 6.25C12.5 7.64995 11.4773 8.84276 10.0431 9.29945L13.5 13H10.5L7.45 9.6H4.75V13H2.5ZM4.75 7.6H8.5C9.4665 7.6 10.25 6.99558 10.25 6.25C10.25 5.50442 9.4665 4.9 8.5 4.9H4.75V7.6Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="text-sm font-bold uppercase tracking-widest">
                <span className="text-white">RAVI</span>{" "}
                <span className="text-zinc-400">VERMA</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-200 transition-all duration-150 hover:bg-zinc-800 active:scale-95"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-3xl font-bold tracking-tight text-zinc-200 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/projects/ujjawal-trivedi-growth"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 font-mono text-xs uppercase tracking-wider text-zinc-100"
            >
              <span>Latest Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>

          <div className="border-t border-zinc-800 pt-6 font-mono text-xs text-zinc-400">
            <p>NEW DELHI, IN • CREATOR GROWTH & MONETISATION</p>
          </div>
        </div>
      )}
    </>
  );
}
