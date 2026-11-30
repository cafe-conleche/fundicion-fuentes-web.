import Image from "next/image";
import Link from "next/link";
import { MediaSlot } from "@/components/media-slot";
import { WhatsappLink } from "@/components/whatsapp-link";
import {
  getCategory,
  productWhatsappMessage,
  type Product,
} from "@/lib/site";

type ProductCardProps = {
  product: Product;
  variant?: "default" | "featured" | "compact" | "row";
};

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const category = getCategory(product.category);
  const isFeatured = variant === "featured";
  const isCompact = variant === "compact";
  const isRow = variant === "row";

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-mist bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-light hover:shadow-xl ${
        isFeatured ? "lg:flex-row" : ""
      } ${isRow ? "md:flex-row" : ""}`}
    >
      <Link
        href={`/productos/${product.slug}`}
        className={`block overflow-hidden ${
          isFeatured ? "lg:w-[44%] shrink-0" : ""
        } ${isRow ? "md:w-64 shrink-0" : ""}`}
      >
        {product.imageSrc ? (
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden bg-paper ${
              isFeatured ? "lg:min-h-[15rem] lg:h-full" : ""
            } ${isRow ? "md:h-full" : ""}`}
          >
            <Image
              src={product.imageSrc}
              alt={product.imageAlt || product.name}
              fill
              sizes={
                isFeatured
                  ? "(min-width: 1024px) 44vw, 100vw"
                  : isRow
                    ? "(min-width: 768px) 256px, 100vw"
                    : "(min-width: 640px) 50vw, 100vw"
              }
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        ) : (
          <MediaSlot
            variant="catalog"
            label={product.name}
            quiet={isRow || isFeatured}
            className={`transition-transform duration-300 hover:scale-105 ${
              isFeatured ? "lg:min-h-[15rem] lg:h-full" : ""
            } ${isRow ? "md:h-full" : ""}`}
          />
        )}
      </Link>
      <div
        className={`relative flex flex-1 flex-col gap-2.5 ${
          isFeatured ? "justify-center p-6 sm:p-8 lg:p-10" : isRow ? "justify-center p-4 md:p-5" : "p-5"
        }`}
      >
        {category ? (
          <p className="eyebrow text-[0.68rem]">
            {category.name}
          </p>
        ) : null}
        <h3
          className={`font-display text-navy ${
            isFeatured ? "text-2xl sm:text-3xl" : isRow ? "text-2xl" : isCompact ? "text-lg" : "text-xl"
          }`}
        >
          <Link
            href={`/productos/${product.slug}`}
            className="transition-colors hover:text-ember"
          >
            {product.name}
          </Link>
        </h3>
        {!isCompact ? (
          <p className="flex-1 text-sm leading-6 text-steel">{product.description}</p>
        ) : null}
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            href={`/productos/${product.slug}`}
            className="btn btn-outline flex-1 py-2 text-sm"
          >
            Ver ficha
          </Link>
          <WhatsappLink
            message={productWhatsappMessage(product.name)}
            variant="green"
            className="flex-1 py-2 text-sm"
          >
            Consultar
          </WhatsappLink>
        </div>
      </div>
    </article>
  );
}
