import Image from "next/image";
import { useTranslations } from "next-intl";
import { SiteIntro } from "@/components/SiteIntro";

export default function IceHavenHomePage() {
  const t = useTranslations();

  return (
    <SiteIntro
      site="ice-haven"
      photo={
        <Image
          src="/images/ice-haven/ice-block.webp"
          alt={t("iceBlockAlt")}
          fill
          sizes="(min-width: 768px) 448px, 256px"
          className="object-cover"
          priority
        />
      }
    />
  );
}
