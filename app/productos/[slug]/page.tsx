import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { WhatsappLink } from "@/components/whatsapp-link";
import {
  getCategory,
  getProduct,
  products,
  productsByCategory,
  productWhatsappMessage,
  site,
  siteOrigin,
} from "@/lib/site";

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/productos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    return { title: "Producto no encontrado" };
  }
  return {
    title: product.name,
    description: `${product.name} en el catálogo de ${site.name}.`,
  };
}

export default async function ProductoPage({
  params,
}: PageProps<"/productos/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = productsByCategory(product.category).filter(
    (item) => item.slug !== product.slug,
  );
  const whatsappMessage = productWhatsappMessage(product.name);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: category?.name,
    url: `${siteOrigin()}/productos/${product.slug}`,
    brand: {
      "@type": "Organization",
      name: site.name,
    },
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 pb-24 sm:px-6 md:py-14 lg:pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <p className="text-sm text-steel">
        <Link href="/productos" className="text-blue hover:text-navy">
          Productos
        </Link>
        {category ? (
          <>
            <span aria-hidden="true"> / </span>
            <Link href={`/productos#${category.slug}`} className="hover:text-navy">
              {category.name}
            </Link>
          </>
        ) : null}
      </p>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <ProductGallery productName={product.name} />

        <div className="lg:sticky lg:top-28">
          {category ? (
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              {category.name}
            </p>
          ) : null}
          <h1 className="mt-2 font-display text-4xl text-navy">{product.name}</h1>
          <p className="mt-4 text-base leading-7 text-steel">{product.description}</p>
          <p className="mt-4 text-sm text-steel">Sin precio publicado. La cotización se hace por WhatsApp.</p>
          <div className="mt-8 hidden lg:block">
            <WhatsappLink message={whatsappMessage}>
              Consultar este producto por WhatsApp
            </WhatsappLink>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-14 border-t border-mist pt-10" aria-labelledby="relacionados-titulo">
          <h2 id="relacionados-titulo" className="font-display text-2xl font-semibold text-navy sm:text-3xl">
            Otras piezas en {category?.name ?? "esta categoría"}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} variant="compact" />
            ))}
          </div>
        </section>
      ) : null}

      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-mist bg-white/95 p-4 backdrop-blur-sm lg:hidden"
        role="region"
        aria-label="Consulta rápida"
      >
        <WhatsappLink message={whatsappMessage} variant="green" className="w-full">
          Consultar por WhatsApp
        </WhatsappLink>
      </div>
    </div>
  );
}
