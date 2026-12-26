import Image from "next/image";
import { useTranslations } from "next-intl";
import { getSiteUrl } from "@/config/routing";
import { businessIds, sites, type SiteId } from "@/config/sites";

/** Liste des quatre sociétés. Celle qui est affichée est en gras. */
export function BusinessLinks({ currentSite }: { currentSite: SiteId }) {
  const t = useTranslations("sites");

  return (
    <ul className="grid gap-1">
      {businessIds.map((id) => (
        <li key={id}>
          <a
            href={getSiteUrl(id)}
            aria-current={id === currentSite ? "true" : undefined}
            className="flex min-h-11 items-center gap-3 py-1 font-medium underline-offset-4 hover:underline aria-[current]:font-bold"
          >
            <Image src={`/logos/${sites[id].logo}/icone-1024.png`} alt="" width={32} height={32} />
            {t(`${id}.name`)}
          </a>
        </li>
      ))}
    </ul>
  );
}
