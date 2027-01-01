"use client";

import { assetUrl } from "../lib/assets";
import { useRef, useState } from "react";
import {
  defaultPortrait,
  portraitSize,
  portraitUrl,
  universeOptions,
} from "../lib/portraits";

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function UniverseProfile() {
  const [current, setCurrent] = useState(defaultPortrait);
  const queue = useRef<typeof universeOptions>([]);
  const src = assetUrl(portraitUrl(current.image, 1));

  function changeUniverse() {
    if (queue.current.length === 0) {
      queue.current = shuffleArray(
        universeOptions.filter((option) => option.image !== current.image)
      );
    }
    const next = queue.current.pop();
    if (next) setCurrent(next);
  }

  return (
    <div className="flex-col items-center order-1 select-none md:flex md:order-2">
      <img
        width={portraitSize}
        height={portraitSize}
        fetchPriority={current === defaultPortrait ? "high" : "auto"}
        srcSet={`${src} 1x, ${assetUrl(portraitUrl(current.image, 2))} 2x`}
        src={src}
        alt="Ankit Jangid"
        className="object-cover w-56 h-56 transition duration-300 ease-in-out rounded-sm"
      />

      <p className="mt-2 text-center text-sm text-neutral-600">{current.label}</p>

      <button
        type="button"
        className="mx-auto flex min-h-11 cursor-pointer items-center justify-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-blue-700 hover:underline focus-visible:outline-blue-700"
        onClick={changeUniverse}
      >
        <span>change vibe</span>
        <span aria-hidden="true">
          <svg aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
          >
            <path
              fill="currentColor"
              d="M7.308 20.308L3 16l4.308-4.308l.713.708l-3.1 3.1H20v1H4.921l3.1 3.1zm9.384-8l-.713-.708l3.1-3.1H4v-1h15.079l-3.1-3.1l.713-.708L21 8z"
            />
          </svg>
        </span>
      </button>
    </div>
  );
}
