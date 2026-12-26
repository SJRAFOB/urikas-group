import Image from "next/image";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { sites, type SiteId } from "@/config/sites";
import { ContactSection } from "./ContactSection";

/**
 * Accueil provisoire de chaque site : nom, phrase courte et panneau en U.
 * Sera remplacé par le vrai accueil à l'étape de chaque société.
 */
export function SiteIntro({ site, photo }: { site: SiteId; photo?: ReactNode }) {
  const t = useTranslations("sites");

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="order-2 md:order-1">
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-balance text-brand-dark md:text-6xl">
            {t(`${site}.name`)}
          </h1>
          <p className="mt-5 max-w-[38ch] text-lg leading-relaxed md:text-xl">{t(`${site}.summary`)}</p>
        </div>

        <div className="u-shape relative order-1 mx-auto aspect-[4/5] w-full max-w-64 overflow-hidden border-x-8 border-b-8 border-brand bg-white md:order-2 md:max-w-md md:border-x-12 md:border-b-12">
          {photo ?? (
            <Image
              src={`/logos/${sites[site].logo}/icone-1024.png`}
              alt=""
              fill
              sizes="(min-width: 768px) 448px, 256px"
              className="object-contain p-[18%]"
              priority
            />
          )}
        </div>
      </section>
      {site !== "admin" && (
        <div className="mx-auto max-w-6xl px-4 pt-20">
          <ContactSection site={site} />
        </div>
      )}
    </>
  );
}
