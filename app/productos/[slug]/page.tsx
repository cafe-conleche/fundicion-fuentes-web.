import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductGallery } from "@/components/product-gallery";
import { WhatsappLink } from "@/components/whatsapp-link";
import {
  getCategory,
  getProduct,
  products,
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

function ProductoFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-14">
      <div className="h-5 w-40 animate-pulse rounded bg-mist" />
      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="aspect-[4/3] animate-pulse rounded-2xl bg-mist lg:col-span-5" />
        <div className="space-y-4 lg:col-span-7">
          <div className="h-4 w-28 animate-pulse rounded bg-mist" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-mist" />
          <div className="h-20 w-full animate-pulse rounded bg-mist" />
        </div>
      </div>
    </div>
  );
}

async function ProductoContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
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

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="lg:col-span-5">
          <ProductGallery
            productName={product.name}
            imageSrc={"imageSrc" in product ? product.imageSrc : undefined}
            imageAlt={product.imageAlt}
          />
        </div>

        <div className="lg:col-span-7 lg:sticky lg:top-28">
          <div className="border-l-2 border-ember pl-4">
            {category ? (
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
                {category.name}
              </p>
            ) : null}
            <h1 className="mt-1.5 font-display text-4xl text-navy">{product.name}</h1>
          </div>
          <p className="mt-4 text-base leading-7 text-steel">{product.description}</p>
          <p className="mt-4 text-sm text-steel">
            Sin precio publicado. La cotización se hace por WhatsApp.
          </p>
          <div className="mt-8 hidden lg:block">
            <WhatsappLink message={whatsappMessage}>
              Consultar este producto por WhatsApp
            </WhatsappLink>
          </div>
        </div>
      </div>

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

export default function ProductoPage({ params }: PageProps<"/productos/[slug]">) {
  return (
    <Suspense fallback={<ProductoFallback />}>
      <ProductoContent params={params} />
    </Suspense>
  );
}
