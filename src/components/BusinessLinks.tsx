import Image from "next/image";
import { useTranslations } from "next-intl";
import { getSiteUrl } from "@/config/routing";
import { businessIds, sites, type SiteId } from "@/config/sites";

/** Liens vers les sociétés du groupe, sauf celle qui est déjà affichée. */
export function BusinessLinks({ currentSite, className }: { currentSite: SiteId; className?: string }) {
  const t = useTranslations("sites");

  return (
    <ul className={className}>
      {businessIds
        .filter((id) => id !== currentSite)
        .map((id) => (
          <li key={id}>
            <a
              href={getSiteUrl(id)}
              className="flex min-h-11 items-center gap-3 py-1 font-medium underline-offset-4 hover:underline"
            >
              <Image src={`/logos/${sites[id].logo}/icone-1024.png`} alt="" width={32} height={32} />
              {t(`${id}.name`)}
            </a>
          </li>
        ))}
    </ul>
  );
}
