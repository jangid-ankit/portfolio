"use client";

import ProjectCard from "./ProjectCard";
import { createThumbnail } from "./ProjectThumbnail";

const CrashGuard = createThumbnail("/cb350_guard.glb", () =>
  import("./ProjectDCanvas")
);
const Mechanics = createThumbnail("/mini_mechanics.glb", () =>
  import("./ProjectACanvas")
);
const ControlSystem = createThumbnail("/mini_cs.glb", () =>
  import("./ProjectBCanvas")
);
const PiCase = createThumbnail("/pi.glb", () => import("./ProjectCCanvas"));

export default function WorkSection() {
  return (
    <ul
      aria-label="Projects"
      className="grid w-full max-w-80 grid-cols-1 justify-between gap-x-8 gap-y-10 text-gray-600 select-none
        sm:max-w-3xl sm:grid-cols-[repeat(2,minmax(0,20rem))]
        lg:max-w-6xl lg:grid-cols-[repeat(3,minmax(0,20rem))]"
    >
      <ProjectCard
        href="/work/engineering-a-safer-crash-guard"
        title="Engineering a Safer Crash Guard"
        description="Inspired from a real-life incident"
      >
        <CrashGuard />
      </ProjectCard>

      <ProjectCard
        href="/work/smart-planter-mechanics-and-fog-system"
        title="Smart Planter - Mechanics"
        description="Can create the imagined."
      >
        <Mechanics />
      </ProjectCard>

      <ProjectCard
        href="/work/smart-planter-control-system"
        title="Smart Planter - Control System"
        description="Can automate anything."
      >
        <ControlSystem />
      </ProjectCard>

      <ProjectCard
        href="/work/raspberry-pi-4-enclosure"
        title="Raspberry Pi Cooling Case"
        description="Precise engineering. 4000+ downloads on GrabCad"
      >
        <PiCase />
      </ProjectCard>
    </ul>
  );
}
