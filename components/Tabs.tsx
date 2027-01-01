"use client";

import { createContext, type ReactNode, useEffect, useState } from "react";

export const MotionContext = createContext<boolean | null>(null);

const sections = [
  { id: "work", label: "WORK" },
  { id: "tech", label: "TECH STACK" },
] as const;

export default function Tabs({ work, tech }: { work: ReactNode; tech: ReactNode }) {
  const [activeTab, setActiveTab] = useState<(typeof sections)[number]["id"]>("work");

  const [reduced, setReduced] = useState<boolean>();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updateMotion() {
      setReduced(preference.matches);
    }
    updateMotion();
    preference.addEventListener("change", updateMotion);
    return () => preference.removeEventListener("change", updateMotion);
  }, []);

  return (
    <>
      <nav id="portfolio" aria-label="Portfolio" tabIndex={-1} className="mx-auto mb-6 flex max-w-80 scroll-mt-4 gap-3 min-[370px]:gap-5 border-b border-neutral-200 text-xs font-semibold tracking-[0.08em] text-neutral-600 sm:max-w-3xl sm:gap-9 sm:text-sm lg:max-w-6xl">
        {sections.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeTab === id}
            className="-mb-px min-h-11 cursor-pointer border-b-2 border-transparent hover:text-neutral-950 focus-visible:outline-blue-700 aria-pressed:border-blue-700 aria-pressed:text-blue-700"
            onClick={() => setActiveTab(id)}
          >
            {label}
          </button>
        ))}
        <a
          href="https://jangidankit.substack.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-blue-700 focus-visible:outline-blue-700"
        >
          ESSAYS
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M3 13 13 3M4 3h9v9" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </a>
      </nav>

      <section className="flex justify-center">
        <MotionContext.Provider value={reduced === undefined ? null : !reduced}>
          {activeTab === "work" ? work : tech}
        </MotionContext.Provider>
      </section>
    </>
  );
}
