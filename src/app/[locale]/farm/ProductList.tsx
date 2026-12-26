import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Todo } from "@/components/Todo";
import { farmProducts, formatNaira, type FarmProduct } from "@/data/farm-products";

/** Les produits pendent d'une même ligne, dans la forme en U des logos. */
export function ProductList() {
  return (
    <ul className="mt-10 grid gap-8 lg:grid-cols-5 lg:gap-6 lg:border-t-4 lg:border-brand">
      {farmProducts.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </ul>
  );
}

function Product({ product: { id, price, unit, status } }: { product: FarmProduct }) {
  const t = useTranslations("farm.products");
  const todo = useTranslations("todo");
  const locale = useLocale();

  return (
    <li className="flex items-center gap-5 lg:block">
      <div className="u-shape relative aspect-[4/5] w-28 shrink-0 overflow-hidden sm:w-36 lg:w-full">
        <Image
          src={`/images/products/${id}.webp`}
          alt={t(`items.${id}.photoAlt`)}
          fill
          sizes="(min-width: 1024px) 210px, 144px"
          className={`object-cover ${status === "out_of_stock" ? "grayscale" : ""}`}
        />
      </div>
      <div className="lg:mt-5">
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
        <p className={`mt-2 font-medium ${status === "available" ? "text-brand-dark" : ""}`}>
          {t(`status.${status}`)}
        </p>
      </div>
    </li>
  );
}
