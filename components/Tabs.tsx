"use client";

import { useState } from "react";
import WorkSection from "./work/WorkSection";
import TechStack from "./TechStack";

export default function Tabs() {
  const [activeTab, setActiveTab] = useState<"work" | "tech" | "essays">(
    "work"
  );

  return (
    <>
      <div className="mx-auto flex max-w-3xl gap-6 py-6 select-none lg:max-w-6xl">
        <button
          className={`${
            activeTab === "work"
              ? "font-semibold text-[#2d2d2d] border-b-2 border-[#2d2d2d]"
              : "text-[#999999] hover:text-[#2d2d2d]"
          } pb-1  hover:cursor-pointer`}
          onClick={() => setActiveTab("work")}
        >
          WORK
        </button>
        <button
          className={`${
            activeTab === "tech"
              ? "font-semibold text-[#2d2d2d] border-b-2 border-[#2d2d2d]"
              : "text-[#999999] hover:text-[#2d2d2d]"
          } pb-1 hover:cursor-pointer`}
          onClick={() => setActiveTab("tech")}
        >
          TECH STACK
        </button>
        <button
          className={`${
            activeTab === "essays"
              ? "font-semibold text-[#2d2d2d] border-b-2 border-[#2d2d2d]"
              : "text-[#999999] hover:text-[#2d2d2d]"
          } pb-1 hover:cursor-pointer`}
          onClick={() => window.open("https://jangidankit.substack.com/", "_blank")}
        >
          ESSAYS
        </button>
      </div>

      <section className="flex justify-center">
        {activeTab === "work" && <WorkSection />}
        {activeTab === "tech" && (
          // <div className="text-center">Adding soon</div>
          <TechStack />
        )}
      </section>
    </>
  );
}
