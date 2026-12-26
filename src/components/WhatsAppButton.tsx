import { useTranslations } from "next-intl";
import { getWhatsAppUrl, whatsappNumber } from "@/config/contact";
import { Todo } from "./Todo";

/** Ouvre WhatsApp avec un message prêt à envoyer. */
export function WhatsAppButton({ message, label }: { message: string; label?: string }) {
  const t = useTranslations();
  const url = getWhatsAppUrl(whatsappNumber, message);
  if (!url) return <Todo>{t("todo.whatsapp")}</Todo>;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center press rounded-full bg-white px-6 font-semibold text-ink outline-2 -outline-offset-2 outline-ink hover:bg-ink hover:text-white"
    >
      {label ?? t("whatsapp.action")}
    </a>
  );
}
