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
      <div className="aspect-[4/3] w-full">{children}</div>
      <Link
        href={href}
        className="mt-2 block hover:text-gray-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <h3 className="text-lg font-semibold text-balance">{title}</h3>
        <p className="text-sm text-pretty text-gray-500">{description}</p>
      </Link>
    </li>
  );
}
