import Image from "next/image";
import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { poultry } from "@/data/farm-products";

/** L'élevage : poules, dindes et canards de la ferme. */
export function Poultry() {
  const t = useTranslations("farm.poultry");

  return (
    <section id="poultry" className="panel mt-20 bg-[#F4B93A]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <div className="pt-14 lg:pt-20">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">{t("title")}</h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">{t("body")}</p>
          <div className="mt-8">
            <WhatsAppButton message={t("message")} />
          </div>
        </div>

        <ul className="rise-list grid grid-cols-3 gap-3 sm:gap-5 lg:pt-16">
          {poultry.map((id) => (
            <li key={id}>
              <div className="u-arch photo-zoom relative aspect-[3/5] overflow-clip [--u-curve:30%]">
                <Image
                  src={`/images/poultry/${id}.webp`}
                  alt={t(`items.${id}.photoAlt`)}
                  fill
                  sizes="(min-width: 1024px) 230px, 33vw"
                  className="photo-drift object-cover"
                />
              </div>
              <h3 className="mt-4 text-center text-lg font-bold sm:text-xl">{t(`items.${id}.name`)}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
