"use client";

import Link from "next/link";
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
    <div className="grid grid-cols-1 gap-24 text-gray-600 select-none lg:grid-cols-3">
      {/* <div className="w-[240px] h-[240px] md:w-[320px] "> */}
      <div className="w-[320px] h-[240px] mb-6">
        <CrashGuard />
        <Link
          href={`/work/engineering-a-safer-crash-guard`}
          className="cursor-pointer"
        >
          <div className="hover:underline">
            <h3 className="mt-2 text-lg font-semibold hover:underline hover:text-gray-800">
              Engineering a Safer Crash Guard
            </h3>
            <p className="text-sm text-gray-500">
              Inspired from a real-life incident
            </p>
          </div>
        </Link>
      </div>

      <div className="h-[240px] w-[320px] ">
        <Mechanics />
        <Link
          href={`/work/smart-planter-mechanics-and-fog-system`}
          className="cursor-pointer"
        >
          <div className="hover:underline">
            <h3 className="mt-2 text-lg font-semibold hover:underline hover:text-gray-800">
              Smart Planter - Mechanics
            </h3>
            <p className="text-sm text-gray-500">Can create the imagined.</p>
          </div>
        </Link>
      </div>

      <div className="w-[320px] h-[240px]">
        <ControlSystem />

        <Link
          href={`/work/smart-planter-control-system`}
          className="cursor-pointer"
        >
          <div className="hover:underline">
            <h3 className="mt-2 text-lg font-semibold hover:underline hover:text-gray-800">
              Smart Planter - Control System
            </h3>
            <p className="text-sm text-gray-500">Can automate anything.</p>
          </div>
        </Link>
      </div>

      <div className="w-[320px] h-[240px] mb-6">
        <PiCase />
        <Link
          href={`/work/raspberry-pi-4-enclosure`}
          className="cursor-pointer"
        >
          <div className="hover:underline">
            <h3 className="mt-2 text-lg font-semibold hover:underline hover:text-gray-800">
              Raspberry Pi Cooling Case
            </h3>
            <p className="text-sm text-gray-500">
              Precise engineering. 4000+ downloads on GrabCad
            </p>
          </div>
        </Link>
      </div>

      
    </div>
  );
}
