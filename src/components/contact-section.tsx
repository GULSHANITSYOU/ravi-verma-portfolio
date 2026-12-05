"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";
import { CONTACT_LINKS } from "@/data/portfolio";

export function ContactSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [goal, setGoal] = useState("Channel Management");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${goal} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nContact: ${contact}\nGoal: ${goal}\n\n${message}`
    );
    window.location.href = `mailto:${CONTACT_LINKS.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 lg:p-10 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-950/60">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              <MessageSquare className="h-4 w-4" />
              <span>Start a Conversation</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Ready to scale your channel or launch?
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Book a ₹99 or ₹499 1-on-1 consultation call to map out your growth plan,
              or reach out directly on WhatsApp or email for monthly channel management.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={CONTACT_LINKS.consultation}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-zinc-950 px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-all duration-150 hover:bg-zinc-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:ring-white"
            >
              <span>Book 1-on-1 Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={CONTACT_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-transparent px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-950 transition-all duration-150 hover:bg-zinc-100 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-900 dark:focus-visible:ring-white"
            >
              <span>WhatsApp Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="space-y-2.5 border-t border-zinc-200 pt-6 dark:border-zinc-800/80">
            <a
              href={`mailto:${CONTACT_LINKS.email}`}
              className="inline-flex items-center gap-2 font-mono text-xs text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{CONTACT_LINKS.email}</span>
            </a>

            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <a
                href={CONTACT_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={CONTACT_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={CONTACT_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="flex h-full min-h-[280px] flex-col items-start justify-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>DRAFT READY IN EMAIL CLIENT</span>
              </div>
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                Thanks, {name}.
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Your inquiry has been prepared for{" "}
                <span className="font-mono text-zinc-950 dark:text-white">
                  {CONTACT_LINKS.email}
                </span>
                . For faster replies, you can also message directly on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setContact("");
                  setMessage("");
                }}
                className="mt-2 rounded-md border border-zinc-300 px-3 py-1.5 font-mono text-xs text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full rounded-md border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:ring-white/10"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-info"
                    className="block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                  >
                    Email or WhatsApp
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="you@example.com or +91..."
                    className="w-full rounded-md border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:ring-white/10"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-goal"
                  className="block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Primary Focus
                </label>
                <select
                  id="contact-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full rounded-md border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-white dark:focus:border-zinc-600 dark:focus:ring-white/10"
                >
                  <option value="Channel Management">Channel Management (YT / FB / IG)</option>
                  <option value="1-on-1 Coaching">1-on-1 Coaching (Hindi Live)</option>
                  <option value="Digital Products & Meta Ads">Digital Products & Meta Ads</option>
                  <option value="AI Content Training">AI Content Training</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Channel Link & Current Stage
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your YouTube/Facebook/Instagram link and what you want to achieve..."
                  className="w-full resize-none rounded-md border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:ring-white/10"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:bg-zinc-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:ring-white sm:w-auto"
              >
                <span>Send Inquiry</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
