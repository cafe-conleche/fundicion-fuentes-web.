import Link from "next/link";
import { CategoryPanel } from "@/components/category-panel";
import { HeroSlider } from "@/components/hero-slider";
import { ProcessShowcase } from "@/components/process-showcase";
import { ProductCard } from "@/components/product-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceRow } from "@/components/service-row";
import { WhatsappLink } from "@/components/whatsapp-link";
import { WorkshopFilm } from "@/components/workshop-film";
import {
  categories,
  generalWhatsappMessage,
  products,
  serviceWhatsappMessage,
  services,
  whatsappNumber,
  workshopVideoSrc,
} from "@/lib/site";

const categoryImages: Record<string, string> = {
  "piezas-industriales": "/images/Discos3.jpeg",
  metalmecanica: "/images/CirculoNegro.jpeg",
  "alcantarillado-urbano": "/images/Rejilla2.jpeg",
  "piezas-a-medida": "/images/DiscosGYM8.jpeg",
};

const bentoSpan: Record<number, string> = {
  0: "lg:col-span-7",
  1: "lg:col-span-5",
  2: "lg:col-span-5",
  3: "lg:col-span-7",
};

export default function Home() {
  const previewServices = services.slice(0, 2);
  const featuredProduct = products[0];
  const secondaryProducts = products.slice(1, 3);

  return (
    <>
      <HeroSlider />

      <section id="la-empresa" className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-white to-paper text-ink">
        <div
          className="pointer-events-none absolute -left-16 top-8 font-display text-[22vw] font-bold leading-none text-navy/[0.05] sm:text-[14rem]"
          aria-hidden="true"
        >
          FF
        </div>
        <ScrollReveal className="relative mx-auto grid w-full max-w-6xl items-end gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-6">
          <div className="min-w-0 lg:col-span-5 lg:pb-6">
            <p className="eyebrow">La empresa</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[0.95] text-navy sm:text-5xl lg:text-6xl">
              El metal toma forma en Masaya.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-steel">
              Fundición Fuentes fabrica piezas fundidas y atiende los servicios del
              taller. El catálogo muestra el tipo de trabajo; la cotización se
              conversa por WhatsApp.
            </p>
            <Link
              href="/nosotros"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:text-blue"
            >
              Ver cómo trabaja el taller
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <WorkshopFilm
            src={workshopVideoSrc}
            label="Recorrido del taller, colada o pieza en proceso"
            className="min-w-0 lg:col-span-7 lg:translate-y-4 [&_figcaption]:text-steel"
          />
        </ScrollReveal>
      </section>

      <ProcessShowcase />

      <section className="bg-paper">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <SectionHeading
            eyebrow="Catálogo"
            title="Elija una categoría"
            description="Cuatro líneas de trabajo. Abra la que se parece a la pieza que necesita."
          />
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-12 lg:overflow-visible">
            {categories.map((category, categoryIndex) => (
              <div
                key={category.slug}
                className={`w-[86%] shrink-0 snap-center sm:w-[46%] lg:w-auto ${bentoSpan[categoryIndex] ?? "lg:col-span-6"}`}
              >
                <CategoryPanel
                  slug={category.slug}
                  name={category.name}
                  description={category.description}
                  priority={categoryIndex === 0}
                  imageSrc={categoryImages[category.slug]}
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="bg-paper">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <SectionHeading
            eyebrow="Muestrario"
            title="Piezas que fabricamos"
            description="Una selección del catálogo para ilustrar el formato de fichas. El listado completo está en Productos."
          />
          <div className="mt-8 space-y-5">
            {featuredProduct ? (
              <ProductCard product={featuredProduct} variant="featured" />
            ) : null}
            <div className="grid gap-5 sm:grid-cols-2">
              {secondaryProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/productos" className="btn btn-primary px-8 py-3 text-base">
              Ver el catálogo completo
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <section className="border-t border-mist/70 bg-[#eef3fa]">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <SectionHeading
            eyebrow="Servicios"
            title="Qué puede solicitar"
            description="Dos servicios para empezar. El resto, incluyendo Impresión 3D, está en la página de servicios."
          />
          <div className="mt-8 space-y-6">
            {previewServices.map((service, index) => (
              <ServiceRow
                key={service.slug}
                name={service.name}
                description={service.description}
                whatsappMessage={serviceWhatsappMessage(service.name)}
                imageSrc={"imageSrc" in service ? service.imageSrc : undefined}
                reverse={index % 2 === 1}
              />
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/servicios" className="btn btn-primary px-8 py-3 text-base">
              Ver todos los servicios
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <section className="border-t border-mist/70 bg-paper py-12 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-deep via-navy to-blue p-8 text-white shadow-xl sm:p-12">
            <div className="steel-grid pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow text-blue-light">Cotización</p>
                <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
                  Cuéntenos la pieza que necesita
                </h2>
                <p className="mt-4 max-w-lg text-base leading-7 text-blue-light">
                  Nombre, teléfono y el detalle del trabajo. El formulario arma el mensaje y lo abre listo en su correo o WhatsApp.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/contacto#cotizacion"
                    className="btn bg-white text-navy hover:bg-blue-light"
                  >
                    Llenar formulario
                  </Link>
                  <Link
                    href="/contacto"
                    className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20"
                  >
                    Ver ubicación
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-light">
                    Línea directa · Atención por WhatsApp
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                    {whatsappNumber.trim() ? whatsappNumber : "WhatsApp pendiente"}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-blue-light/90">
                    Si prefiere conversar directamente con el taller, abra el chat en un clic.
                  </p>
                  <WhatsappLink
                    message={generalWhatsappMessage}
                    variant="green"
                    className="mt-5 w-full sm:w-fit"
                  >
                    Abrir WhatsApp
                  </WhatsappLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
