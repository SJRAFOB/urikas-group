import Image from "next/image";
import { useTranslations } from "next-intl";
import { SiteIntro } from "@/components/SiteIntro";

export default function FarmHomePage() {
  const t = useTranslations();

  return (
    <SiteIntro
      site="farm"
      photo={
        <Image
          src="/images/farm/pepper-field-sunset.webp"
          alt={t("farmPhotoAlt")}
          fill
          sizes="(min-width: 768px) 448px, 256px"
          className="object-cover"
          priority
        />
      }
    />
  );
}
