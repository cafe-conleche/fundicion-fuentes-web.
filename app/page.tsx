import Link from "next/link";
import { CategoryPanel } from "@/components/category-panel";
import { HeroSlider } from "@/components/hero-slider";
import { ProcessShowcase } from "@/components/process-showcase";
import { ProductCard } from "@/components/product-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceRow } from "@/components/service-row";
import { WorkshopFilm } from "@/components/workshop-film";
import {
  categories,
  products,
  serviceWhatsappMessage,
  services,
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
  const previewProducts = products.slice(0, 3);

  return (
    <>
      <HeroSlider />

      {/* 01 · La empresa (fondo blanco) */}
      <section id="la-empresa" className="relative scroll-mt-20 overflow-hidden bg-white text-ink">
        <svg
          viewBox="0 0 240 240"
          fill="none"
          className="pointer-events-none absolute -left-10 top-6 h-64 w-64 text-navy/[0.045] sm:h-80 sm:w-80"
          aria-hidden="true"
        >
          <polygon
            points="120,20 206,70 206,170 120,220 34,170 34,70"
            stroke="currentColor"
            strokeWidth="16"
            strokeLinejoin="round"
          />
          <circle cx="120" cy="120" r="46" stroke="currentColor" strokeWidth="14" />
          <circle cx="120" cy="120" r="28" stroke="currentColor" strokeWidth="4" strokeDasharray="8 6" />
        </svg>
        <ScrollReveal className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <p className="eyebrow">La empresa · Desde 1985</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
              El metal toma forma en Masaya.
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-steel">
              Taller de Fundición Fuentes fabrica piezas industriales en{" "}
              <strong className="font-semibold text-navy">
                hierro colado, aluminio y bronce
              </strong>
              , con mecanizado en tornos, fresadoras y taladros para industrias
              mineras, metalmecánicas y de movimiento de tierras.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-navy">
              <span className="rounded-full border border-ember/30 bg-ember/10 px-3 py-1 text-ember">
                Fundado en 1985
              </span>
              <span className="rounded-full border border-mist bg-paper px-3 py-1">
                Hierro colado · Aluminio · Bronce
              </span>
              <span className="rounded-full border border-mist bg-paper px-3 py-1">
                Km 30.8 Masaya–Granada
              </span>
            </div>
            <Link
              href="/nosotros"
              className="btn btn-outline mt-6 w-fit"
            >
              Ver historia y trayectoria →
            </Link>
          </div>
          <WorkshopFilm
            src={workshopVideoSrc}
            label="Recorrido del taller, colada o pieza en proceso"
            className="min-w-0 lg:col-span-7 [&_figcaption]:text-steel"
          />
        </ScrollReveal>
      </section>

      {/* 02 · El oficio paso a paso (fondo #eef3fa) */}
      <ProcessShowcase />

      {/* 03 · Catálogo por categorías (fondo blanco) */}
      <section className="bg-white py-14 md:py-20">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Catálogo"
            title="Elija una categoría"
            description="Cuatro líneas de trabajo. Abra la que se parece a la pieza que necesita."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {categories.map((category, categoryIndex) => (
              <div
                key={category.slug}
                className={bentoSpan[categoryIndex] ?? "lg:col-span-6"}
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

      {/* 04 · Muestrario de piezas (fondo #eef3fa) */}
      <section className="border-y border-mist/80 bg-[#eef3fa] py-14 md:py-20">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Muestrario"
              title="Piezas que fabricamos"
              description="Una selección del catálogo para ilustrar el formato de fichas. El listado completo está en Productos."
            />
            <Link href="/productos" className="btn btn-primary w-fit shrink-0 px-6 py-2.5">
              Ver catálogo completo
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {previewProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 05 · Servicios del taller (fondo blanco) */}
      <section className="bg-white py-14 md:py-20">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Servicios"
              title="Qué puede solicitar"
              description="Dos servicios para empezar. El resto, incluyendo Impresión 3D, está en la página de servicios."
            />
            <Link href="/servicios" className="btn btn-primary w-fit shrink-0 px-6 py-2.5">
              Ver todos los servicios
            </Link>
          </div>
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
        </ScrollReveal>
      </section>

      {/* 06 · Redirección a cotización (fondo #eef3fa) */}
      <section className="border-t border-mist/80 bg-[#eef3fa] py-14 md:py-20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="page-hero relative overflow-hidden rounded-2xl border border-white/10 p-8 text-white shadow-xl sm:p-12">
            <div className="steel-grid pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow text-blue-light">Cotización y consultas</p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
                  ¿Tiene una pieza o consulta en concreto?
                </h2>
                <p className="mt-3 max-w-lg text-base leading-7 text-blue-light">
                  Si necesita cotizar un trabajo específico, enviar medidas o
                  preguntar por disponibilidad de fabricación, pase a la sección
                  de contacto para atenderle directamente.
                </p>
              </div>

              <div className="flex lg:col-span-5 lg:justify-end">
                <Link
                  href="/contacto#cotizacion"
                  className="btn w-full bg-ember px-7 py-3.5 text-white shadow-lg hover:bg-[#b03416] sm:w-auto"
                >
                  Ir a cotizar una pieza →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
