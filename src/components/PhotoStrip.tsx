"use client";

import Image from "next/image";
import { useRef } from "react";

type StripPhoto = { src: string; alt: string; caption: string };

/** Bande de photos à faire glisser : au doigt sur téléphone, avec les boutons ou le clavier sur ordinateur. */
export function PhotoStrip({ photos, labels }: { photos: StripPhoto[]; labels: { list: string; previous: string; next: string } }) {
  const list = useRef<HTMLUListElement>(null);

  // Le défilement doux suit le réglage « moins d'animations » du visiteur.
  function move(direction: 1 | -1) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.current?.scrollBy({ left: direction * list.current.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" });
  }

  const button = "inline-flex min-h-12 cursor-pointer items-center press rounded-full bg-ink px-6 font-semibold text-white hover:bg-white hover:text-ink";

  return (
    <div className="mt-10">
      <ul
        ref={list}
        tabIndex={0}
        aria-label={labels.list}
        className="flex snap-x snap-proximity gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 md:scroll-px-[max(1rem,calc((100vw-72rem)/2+1rem))] md:px-[max(1rem,calc((100vw-72rem)/2+1rem))]"
      >
        {photos.map(({ src, alt, caption }) => (
          <li key={src} className="w-[78vw] max-w-md shrink-0 snap-start rounded-card bg-white p-2">
            <div className="photo-zoom relative aspect-[4/3] overflow-clip rounded-photo">
              <Image src={src} alt={alt} fill sizes="(min-width: 640px) 448px, 78vw" className="object-cover" />
            </div>
            <p className="px-3 py-4 text-lg font-medium">{caption}</p>
          </li>
        ))}
      </ul>
      <div className="mx-auto mt-4 flex max-w-6xl gap-3 px-4">
        <button type="button" onClick={() => move(-1)} className={button}>
          {labels.previous}
        </button>
        <button type="button" onClick={() => move(1)} className={button}>
          {labels.next}
        </button>
      </div>
    </div>
  );
}
