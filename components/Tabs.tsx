"use client";

import { useState } from "react";
import WorkSection from "./work/WorkSection";
import TechStack from "./TechStack";

const sections = [
  { id: "work", label: "WORK" },
  { id: "tech", label: "TECH STACK" },
] as const;

export default function Tabs() {
  const [activeTab, setActiveTab] = useState<(typeof sections)[number]["id"]>("work");

  return (
    <>
      <div className="mx-auto mb-6 flex max-w-80 gap-6 border-b border-neutral-200 text-xs font-semibold tracking-[0.08em] text-neutral-600 sm:max-w-3xl sm:gap-9 sm:text-sm lg:max-w-6xl">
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
      </div>

      <section className="flex justify-center">
        {activeTab === "work" ? <WorkSection /> : <TechStack />}
      </section>
    </>
  );
}
