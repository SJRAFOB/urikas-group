"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; label: string; alt: string };

/** Photos d'une maison : la grande change quand on choisit une pièce. */
export function HouseGallery({ photos, badge }: { photos: Photo[]; badge: string }) {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      <div className="photo-zoom relative aspect-[4/3] overflow-clip rounded-photo bg-ink/10">
        <Image
          // La clé relance le fondu à chaque changement de photo.
          key={photos[selected].src}
          src={photos[selected].src}
          alt={photos[selected].alt}
          fill
          sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
          className="photo-fade object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-yellow-200 px-3 py-1.5 text-sm font-semibold text-ink">{badge}</span>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-1">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className="group cursor-pointer rounded-xl p-1 text-[clamp(0.7rem,3.6vw,0.875rem)] transition-colors font-medium aria-pressed:bg-accent aria-pressed:text-white"
          >
            <span className="relative block aspect-[4/3] overflow-clip rounded-lg">
              <Image src={photo.src} alt="" fill sizes="100px" className="object-cover" />
            </span>
            <span className="mt-1 block group-hover:underline">{photo.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
