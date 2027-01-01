import SocialLinks from "../components/SocialLinks";
import WorkSection from "../components/work/WorkSection";
import TechStack from "../components/TechStack";
import Tabs from "../components/Tabs";
import UniverseProfile from "../components/Universes";

import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata(
  "Ankit Jangid | IoT, Digital Twins and Engineering",
  "Explore Ankit Jangid’s engineering projects, from IoT hardware and sensor networks to digital twins, software and interactive 3D models.",
);

export default function Home() {
  return (
    <>
      <a
        href="#portfolio"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-6 focus:z-10 focus:bg-white focus:p-3 focus:text-blue-700"
      >
        Skip to portfolio
      </a>
      <main className="min-h-screen px-6 pt-7 pb-14 text-neutral-900 md:pt-16 md:pb-20">
        <section className="mx-auto flex max-w-lg flex-col items-center gap-4 md:max-w-3xl md:flex-row md:items-start md:justify-between md:gap-12 lg:max-w-6xl">
          <div className="md:max-w-[44rem] md:flex-1">
            <h1 className="text-[2.375rem] leading-[1.1] font-bold tracking-[-0.055em] md:text-5xl lg:text-[3.25rem]">
              Ankit Jangid<span aria-hidden="true" className="text-blue-700">.</span>
            </h1>
            <p className="mt-3 text-xl leading-snug tracking-tight text-balance md:text-2xl">
              Experienced in bridging physical and digital systems.
            </p>
            <div className="mt-4 space-y-2 leading-6 md:space-y-3 md:leading-relaxed text-pretty text-neutral-600">
              <p>
                Over my career, I have transitioned from developing foundational IoT
                hardware and sensor networks to leading the technical execution of
                enterprise digital twin platforms.
              </p>
              <p>Outside of work output I like to read, run, motorbike.</p>
              <p>
                I am always excited to learn through conversations, please feel free
                to reach out if you’d like to collaborate or chat!
              </p>
            </div>
            <SocialLinks />
          </div>

          <div className="shrink-0">
            <UniverseProfile />
          </div>
        </section>
        <section className="mt-4 md:mt-10">
          <Tabs work={<WorkSection />} tech={<TechStack />} />
        </section>
      </main>

      <footer className="py-5 text-center text-[0.8125rem] text-neutral-600">
        © {new Date().getFullYear()} Ankit Jangid. All rights reserved.
      </footer>
    </>
  );
}
