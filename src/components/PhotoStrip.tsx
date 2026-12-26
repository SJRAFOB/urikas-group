"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type StripPhoto = { src: string; alt: string; caption: string };
type Labels = Record<"list" | "previous" | "next" | "pause" | "play", string>;

/** Vitesse du défilement, en pixels par seconde. */
const SPEED = 45;
/** Pause après un geste du visiteur, en millisecondes. */
const REST = 2500;

const calmQuery = "(prefers-reduced-motion: reduce)";

/** Vrai si le visiteur a demandé « moins d'animations » sur son appareil. */
function useCalm() {
  return useSyncExternalStore(
    (update) => {
      const media = window.matchMedia(calmQuery);
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    },
    () => window.matchMedia(calmQuery).matches,
    () => false,
  );
}

/** Distance entre une photo et sa copie : la longueur d'un tour complet. */
function getLoop(list: HTMLElement) {
  const { children } = list;
  const copy = children[children.length / 2] as HTMLElement | undefined;
  return copy ? copy.offsetLeft - (children[0] as HTMLElement).offsetLeft : 0;
}

/**
 * Bande de photos qui défile seule, en boucle. Les photos sont affichées deux fois :
 * au bout d'un tour, on revient au début sans que cela se voie.
 * Elle attend quand le visiteur la touche, la survole ou la parcourt au clavier.
 */
export function PhotoStrip({ photos, labels }: { photos: StripPhoto[]; labels: Labels }) {
  const list = useRef<HTMLUListElement>(null);
  /** Moment à partir duquel la bande peut repartir. */
  const waitUntil = useRef(0);
  const calm = useCalm();
  /** Choix fait avec le bouton. Sans choix, la bande suit le réglage de l'appareil. */
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const playing = choice ? choice === "play" : !calm;

  useEffect(() => {
    const element = list.current;
    if (!element || !playing) return;

    let frame = 0;
    let last = 0;
    let position = element.scrollLeft;

    function step(now: number) {
      frame = requestAnimationFrame(step);
      // 50 ms au plus : pas de saut après un ralentissement ou un changement d'onglet.
      const elapsed = Math.min(now - last, 50);
      last = now;
      if (!element || performance.now() < waitUntil.current || element.matches(":hover, :focus-visible")) return;

      // Le visiteur a déplacé la bande : on repart de là.
      if (Math.abs(element.scrollLeft - position) > 2) position = element.scrollLeft;
      position += (SPEED * elapsed) / 1000;
      const loop = getLoop(element);
      if (loop && position >= loop) position -= loop;
      element.scrollLeft = position;
    }

    // Rien ne tourne tant que la bande n'est pas à l'écran.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing]);

  const wait = (duration: number) => {
    waitUntil.current = performance.now() + duration;
  };

  function move(direction: 1 | -1) {
    const element = list.current;
    if (!element) return;
    wait(REST);
    const distance = element.clientWidth * 0.7;
    const loop = getLoop(element);
    // On change de copie avant de bouger, pour ne jamais arriver au bout.
    if (direction === -1 && element.scrollLeft < distance) element.scrollLeft += loop;
    if (direction === 1 && element.scrollLeft >= loop) element.scrollLeft -= loop;
    element.scrollBy({ left: direction * distance, behavior: calm ? "auto" : "smooth" });
  }

  const button = "inline-flex min-h-12 cursor-pointer items-center press rounded-full bg-ink px-6 font-semibold text-white hover:bg-white hover:text-ink";

  return (
    <div className="mt-10">
      <ul
        ref={list}
        tabIndex={0}
        aria-label={labels.list}
        onTouchStart={() => wait(Infinity)}
        onTouchEnd={() => wait(REST)}
        onTouchCancel={() => wait(REST)}
        onWheel={() => wait(REST)}
        className="relative flex gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:px-[max(1rem,calc((100vw-72rem)/2+1rem))]"
      >
        {[false, true].flatMap((copy) =>
          photos.map(({ src, alt, caption }) => (
            // La copie est cachée aux lecteurs d'écran : ils lisent chaque photo une seule fois.
            <li key={`${src}-${copy}`} aria-hidden={copy} className="w-[78vw] max-w-md shrink-0 rounded-card bg-white p-2">
              <div className="photo-zoom relative aspect-[4/3] overflow-clip rounded-photo">
                <Image src={src} alt={copy ? "" : alt} fill sizes="(min-width: 640px) 448px, 78vw" className="object-cover" />
              </div>
              <p className="px-3 py-4 text-lg font-medium">{caption}</p>
            </li>
          )),
        )}
      </ul>
      <div className="mx-auto mt-4 flex max-w-6xl flex-wrap gap-3 px-4">
        <button type="button" onClick={() => move(-1)} className={button}>
          {labels.previous}
        </button>
        <button type="button" onClick={() => move(1)} className={button}>
          {labels.next}
        </button>
        <button type="button" onClick={() => setChoice(playing ? "pause" : "play")} className={button}>
          {playing ? labels.pause : labels.play}
        </button>
      </div>
    </div>
  );
}
