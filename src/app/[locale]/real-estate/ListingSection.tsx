import { useTranslations } from "next-intl";
import { Todo } from "@/components/Todo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getAvailableListings, getRoomPhoto, rooms, type ListingOffer } from "@/data/listings";
import { HouseGallery } from "./HouseGallery";

/** Informations à demander aux propriétaires. */
const facts = ["area", "bedrooms", "price"] as const;

/** Maisons à louer ou à vendre : titre à gauche, annonces à droite. */
export function ListingSection({ id, offer, className = "" }: { id: string; offer: ListingOffer; className?: string }) {
  const t = useTranslations("realEstate.listings");
  const badge = useTranslations("examplePhoto")("label");
  const houses = getAvailableListings(offer);

  return (
    <section id={id} className={className}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:py-20 lg:grid-cols-[1fr_2.2fr] lg:gap-14">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">{t(`${offer}.title`)}</h2>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed">{t(`${offer}.body`)}</p>
        </div>
        {houses.length === 0 ? (
          <p className="text-lg">{t("empty")}</p>
        ) : (
          <ul className="rise-list grid gap-6 sm:grid-cols-2">
            {houses.map((house) => (
              <li key={house.id} className="flex flex-col rounded-card bg-white p-2 text-ink">
                <HouseGallery
                  badge={badge}
                  photos={[
                    { src: house.photo, label: t("rooms.outside.label"), alt: t(`photoAlt.${house.id}`) },
                    ...rooms.map((room) => ({
                      src: getRoomPhoto(house, room),
                      label: t(`rooms.${room}.label`),
                      alt: t(`rooms.${room}.alt`),
                    })),
                  ]}
                />
                <div className="flex grow flex-col p-4 md:p-5">
                  <h3 className="text-xl font-bold">{t(`${offer}.example`)}</h3>
                  <dl className="mt-4 mb-6 grid gap-3">
                    {facts.map((fact) => (
                      <div key={fact} className="flex flex-wrap items-center justify-between gap-2">
                        <dt className="font-medium">{t(`facts.${fact}.label`)}</dt>
                        <dd>
                          <Todo>{t(`facts.${fact}.todo`)}</Todo>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto">
                    <WhatsAppButton message={t(`${offer}.message`)} label={t("visit")} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
