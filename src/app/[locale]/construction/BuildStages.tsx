"use client";

import Image from "next/image";
import { useState } from "react";

type Stage = { photo: string; title: string; body: string; alt: string };

/** Un curseur fait avancer le chantier, des murs à la maison terminée. */
export function BuildStages({ stages, label, badge }: { stages: Stage[]; label: string; badge: string }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className="mt-10 grid rounded-card bg-white p-2 lg:grid-cols-[1.7fr_1fr]">
      <div className="relative aspect-[4/3] overflow-clip rounded-photo bg-ink/10">
        {/* Les photos sont superposées : seule celle de l'étape choisie est visible. */}
        {stages.map(({ photo, alt }, index) => (
          <Image
            key={photo}
            src={photo}
            alt={index === current ? alt : ""}
            aria-hidden={index !== current}
            fill
            sizes="(min-width: 1024px) 705px, 100vw"
            className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${index <= current ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <span className="absolute top-3 left-3 rounded-full bg-yellow-200 px-3 py-1.5 text-sm font-semibold text-ink">{badge}</span>
      </div>

      <div className="flex flex-col justify-center p-4 md:p-8">
        <input
          type="range"
          min={0}
          max={stages.length - 1}
          step={1}
          value={current}
          onChange={(event) => setCurrent(Number(event.target.value))}
          aria-label={label}
          aria-valuetext={stages[current].title}
          className="h-12 w-full cursor-pointer accent-ink"
        />
        <ol className="flex justify-between gap-0.5 sm:gap-2 lg:flex-col lg:gap-0">
          {stages.map(({ title }, index) => (
            <li key={title}>
              <button
                type="button"
                onClick={() => setCurrent(index)}
                aria-current={index === current ? "step" : undefined}
                className="min-h-12 cursor-pointer px-1 text-left font-medium underline-offset-8 hover:underline aria-[current=step]:font-bold aria-[current=step]:underline aria-[current=step]:decoration-brand aria-[current=step]:decoration-4 md:text-xl"
              >
                {title}
              </button>
            </li>
          ))}
        </ol>
        <p aria-live="polite" className="mt-4 max-w-[60ch] lg:min-h-28 text-lg leading-relaxed">
          {stages[current].body}
        </p>
      </div>
    </div>
  );
}
