import { useTranslations } from "next-intl";
import { getWhatsAppUrl, whatsappNumber } from "@/config/contact";
import type { SiteId } from "@/config/sites";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Bouton rond fixé en bas à droite, visible pendant tout le défilement. */
export function WhatsAppFloatingButton({ site }: { site: SiteId }) {
  const t = useTranslations();
  const url = getWhatsAppUrl(whatsappNumber, t("contact.message", { site: t(`sites.${site}.name`) }));
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp.action")}
      title={t("whatsapp.action")}
      // Le bord blanc garde le bouton visible sur les fonds verts.
      className="fixed right-4 bottom-4 z-10 flex size-15 items-center justify-center rounded-full border-3 border-white bg-[#25D366] text-ink shadow-lg transition-colors hover:bg-ink hover:text-white sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-8" />
    </a>
  );
}
