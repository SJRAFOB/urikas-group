import { useTranslations } from "next-intl";
import { getPhoneUrl, whatsappNumber } from "@/config/contact";
import type { SiteId } from "@/config/sites";
import { WhatsAppButton } from "./WhatsAppButton";

/** Partie contact commune : même numéro pour tout le groupe. */
export function ContactSection({ site }: { site: SiteId }) {
  const t = useTranslations();

  return (
    <section id="contact">
      <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{t("contact.title")}</h2>
      <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">{t("contact.body")}</p>
      {whatsappNumber && (
        <p className="mt-4 text-2xl font-bold">
          <a href={getPhoneUrl(whatsappNumber)} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            {whatsappNumber}
          </a>
        </p>
      )}
      <div className="mt-6">
        <WhatsAppButton message={t("contact.message", { site: t(`sites.${site}.name`) })} />
      </div>
    </section>
  );
}
