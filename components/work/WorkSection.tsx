"use client";

import ProjectCard from "./ProjectCard";
import { createThumbnail } from "./ProjectThumbnail";
import { portfolio } from "../../lib/portfolio";

const scenes = {
  cb350_guard: () => import("./ProjectDCanvas"),
  mini_mechanics: () => import("./ProjectACanvas"),
  mini_cs: () => import("./ProjectBCanvas"),
  pi: () => import("./ProjectCCanvas"),
};

const projects = portfolio.map(({ model, ...project }) => ({
  ...project,
  Thumbnail: createThumbnail(`/${model}.glb`, scenes[model]),
}));

export default function WorkSection({ animate = true }: { animate?: boolean | null }) {
  return (
    <ul
      aria-label="Projects"
      className="grid w-full max-w-80 grid-cols-1 justify-between gap-x-8 gap-y-10 select-none
        sm:max-w-3xl sm:grid-cols-[repeat(2,minmax(0,20rem))]
        lg:max-w-6xl lg:grid-cols-[repeat(3,minmax(0,20rem))]"
    >
      {projects.map(({ slug, title, caption, Thumbnail }) => (
        <ProjectCard key={slug} href={`/work/${slug}`} title={title} description={caption}>
          <Thumbnail animate={animate} />
        </ProjectCard>
      ))}
    </ul>
  );
}
