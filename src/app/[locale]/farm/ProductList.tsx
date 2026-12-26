import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Todo } from "@/components/Todo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { farmProducts, formatNaira, type FarmProduct } from "@/data/farm-products";

/** Chaque fiche a la couleur de son produit et une photo en forme de U. */
export function ProductList() {
  const t = useTranslations("farm.products.ask");

  return (
    <ul className="rise-list mt-10 grid gap-4 lg:grid-cols-4">
      {farmProducts.map((product) => (
        <Product key={product.id} product={product} />
      ))}
      {/* Dernière case de la grille : demander ce qui est prêt. */}
      <li className="flex flex-col justify-end gap-5 rounded-card bg-brand-dark p-6 text-white">
        <h3 className="text-2xl font-bold leading-tight">{t("title")}</h3>
        <p className="leading-relaxed">{t("body")}</p>
        <div>
          <WhatsAppButton message={t("message")} label={t("action")} />
        </div>
      </li>
    </ul>
  );
}

function Product({ product: { id, price, unit, status, color } }: { product: FarmProduct }) {
  const t = useTranslations("farm.products");
  const todo = useTranslations("todo");
  const locale = useLocale();

  return (
    <li className="flex gap-4 rounded-card p-2 pb-4 lg:block" style={{ background: color }}>
      <div className="u-arch photo-zoom relative aspect-[4/5] w-28 shrink-0 self-start overflow-clip sm:w-36 lg:w-full">
        <Image
          src={`/images/products/${id}.webp`}
          alt={t(`items.${id}.photoAlt`)}
          fill
          sizes="(min-width: 1024px) 240px, 144px"
          className={`photo-drift object-cover ${status === "out_of_stock" ? "grayscale" : ""}`}
        />
      </div>
      <div className="pt-3 pr-2 lg:px-3 lg:pt-5">
        <h3 className="text-xl font-bold">{t(`items.${id}.name`)}</h3>
        <p className="mt-1 leading-snug">{t(`items.${id}.description`)}</p>
        <p className="mt-3 text-lg font-semibold">
          {price !== null && unit ? (
            t("price", { price: formatNaira(price, locale), unit: t(`units.${unit}`) })
          ) : (
            <Todo>
              {todo("price")} / {unit ? t(`units.${unit}`) : todo("unit")}
            </Todo>
          )}
        </p>
        <p className={`mt-2 font-semibold ${status === "available" ? "text-brand-dark" : ""}`}>
          {status ? t(`status.${status}`) : <Todo>{todo("availability")}</Todo>}
        </p>
      </div>
    </li>
  );
}
