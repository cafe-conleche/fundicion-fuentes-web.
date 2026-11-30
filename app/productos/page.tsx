import type { Metadata } from "next";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { ProductCard } from "@/components/product-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WhatsappLink } from "@/components/whatsapp-link";
import {
  categories,
  generalWhatsappMessage,
  productsByCategory,
  site,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Productos",
  description: `Catálogo de productos de ${site.name}, organizado por categorías.`,
};

export default function ProductosPage() {
  return (
    <>
      {/* Encabezado */}
      <section className="page-hero relative overflow-hidden border-b border-white/10 text-white">
        <PageHeroBackdrop />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-light">
            Catálogo · {site.location}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[0.95] sm:text-5xl lg:text-6xl">
            Productos
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-blue-light">
            Recorra las piezas por categoría. Cada ficha cuenta con consulta
            directa por WhatsApp; no se publican precios en el sitio.
          </p>
        </div>
      </section>

      {/* Índice rápido de categorías */}
      <section className="sticky top-[4.5rem] z-30 border-y border-mist/80 bg-[#eef3fa]/95 backdrop-blur-md">
        <nav
          className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-2 px-4 py-3.5 sm:gap-2.5 sm:px-6 sm:py-4"
          aria-label="Categorías del catálogo"
        >
          {categories.map((category) => (
            <a
              key={category.slug}
              href={`#${category.slug}`}
              className="rounded-full border border-mist bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-xs transition-all hover:border-ember hover:bg-ember hover:text-white sm:px-4 sm:py-2 sm:text-sm"
            >
              {category.name}
            </a>
          ))}
        </nav>
      </section>

      {/* Listado por categoría (tarjetas intactas) */}
      <div className="bg-paper py-12 sm:py-16">
        <ScrollReveal className="mx-auto w-full max-w-6xl space-y-14 px-4 sm:px-6">
          {categories.map((category) => {
            const items = productsByCategory(category.slug);
            return (
              <section key={category.slug} id={category.slug} className="scroll-mt-28">
                <div className="flex items-center gap-2">
                  <span className="h-1 w-6 rounded-full bg-ember" aria-hidden="true" />
                  <span className="h-1 w-3 rounded-full bg-blue-mid" aria-hidden="true" />
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
                  {category.name}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-steel">
                  {category.description}
                </p>
                <div className="mt-6 flex flex-col gap-4">
                  {items.map((product) => (
                    <ProductCard key={product.slug} product={product} variant="row" />
                  ))}
                </div>
              </section>
            );
          })}

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-mist bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">
                ¿Necesita una pieza fuera de catálogo?
              </h2>
              <p className="mt-1 text-sm text-steel">
                Envíenos su muestra o requerimiento y lo revisamos directamente en el taller.
              </p>
            </div>
            <WhatsappLink message={generalWhatsappMessage} variant="green" className="shrink-0">
              Cotizar por WhatsApp
            </WhatsappLink>
          </div>
        </ScrollReveal>
      </div>
    </>
  );
}
