import Image from "next/image";
import { useTranslations } from "next-intl";

type ExamplePhotoProps = { src: string; alt: string; sizes: string; className?: string };

/** Photo provisoire : l'étiquette évite de la prendre pour une vraie maison ou un vrai chantier du groupe. */
export function ExamplePhoto({ src, alt, sizes, className = "" }: ExamplePhotoProps) {
  const t = useTranslations("examplePhoto");

  return (
    <div className={`photo-zoom relative overflow-clip rounded-card ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="photo-drift object-cover" />
      <span className="absolute top-3 left-3 rounded-full bg-yellow-200 px-3 py-1.5 text-sm font-semibold text-ink">{t("label")}</span>
    </div>
  );
}
