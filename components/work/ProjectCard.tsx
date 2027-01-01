import Link from "next/link";
import type { ReactNode } from "react";

type ProjectCardProps = {
  href: string;
  title: string;
  description: string;
  children: ReactNode;
};

export default function ProjectCard({
  href,
  title,
  description,
  children,
}: ProjectCardProps) {
  return (
    <li className="min-w-0">
      <div className="relative isolate aspect-[4/3] w-full bg-[#EBEBEB]">{children}</div>
      <Link
        href={href}
        className="group mt-3 block text-neutral-900 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
      >
        <h2 className="text-lg leading-snug font-semibold tracking-tight text-balance group-hover:underline underline-offset-4">{title}</h2>
        <p className="mt-1 text-sm leading-relaxed text-pretty text-neutral-600">{description}</p>
      </Link>
    </li>
  );
}
