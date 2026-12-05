"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ACCORDION_ENTRIES, type AccordionEntry } from "@/data/portfolio";

type FilterCategory = "All" | AccordionEntry["category"];

const CATEGORIES: FilterCategory[] = [
  "All",
  "Career & Education",
  "FAQs",
];

export function FaqAccordion() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [openId, setOpenId] = useState<string | null>(ACCORDION_ENTRIES[0]?.id ?? null);

  const filtered =
    activeCategory === "All"
      ? ACCORDION_ENTRIES
      : ACCORDION_ENTRIES.filter((entry) => entry.category === activeCategory);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Filter experience and FAQs"
        className="flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveCategory(category);
                const firstMatch =
                  category === "All"
                    ? ACCORDION_ENTRIES[0]
                    : ACCORDION_ENTRIES.find((item) => item.category === category);
                setOpenId(firstMatch?.id ?? null);
              }}
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white ${
                isActive
                  ? "bg-zinc-950 text-white dark:bg-white dark:text-black"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filtered.map((entry) => {
          const isOpen = openId === entry.id;
          return (
            <div
              key={entry.id}
              className="rounded-2xl border border-zinc-200 bg-white transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:hover:border-zinc-700/80 backdrop-blur-sm"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => handleToggle(entry.id)}
                className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white rounded-2xl"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {entry.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {entry.meta}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {entry.title}
                  </h3>
                </div>

                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition-transform duration-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-zinc-100 px-5 pb-5 pt-4 dark:border-zinc-800/70 sm:px-6 sm:pb-6">
                  <ul className="space-y-2.5">
                    {entry.content.map((line, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
