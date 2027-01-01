"use client";

import { useContext } from "react";
import { MotionContext } from "../Tabs";
import { createThumbnail } from "./ProjectThumbnail";

const thumbnails = {
  cb350_guard: createThumbnail("cb350_guard", () => import("./ProjectDCanvas")),
  mini_mechanics: createThumbnail("mini_mechanics", () => import("./ProjectACanvas")),
  mini_cs: createThumbnail("mini_cs", () => import("./ProjectBCanvas")),
  pi: createThumbnail("pi", () => import("./ProjectCCanvas")),
};

export default function ModelPreview({ model }: { model: keyof typeof thumbnails }) {
  const animate = useContext(MotionContext);
  const Thumbnail = thumbnails[model];
  return <Thumbnail animate={animate} />;
}
