import type { Metadata } from "next";
import { MediaSlot } from "@/components/media-slot";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ServiceRow } from "@/components/service-row";
import { WhatsappLink } from "@/components/whatsapp-link";
import { serviceWhatsappMessage, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicios",
  description: `Servicios de ${site.name}: fundición, moldeado, maquinado, mantenimiento e impresión 3D.`,
};

const printerHighlights = [
  {
    title: "Prototipos y validación previa",
    text: "Permite visualizar volumen, encastre o geometría antes de fabricar una pieza definitiva.",
  },
  {
    title: "Modelos base para moldeo",
    text: "Complementa el trabajo tradicional del taller apoyando la preparación de patrones y moldes.",
  },
  {
    title: "Piezas bajo requerimiento",
    text: "Cada trabajo se evalúa según archivo o muestra; materiales y alcances se confirman al cotizar.",
  },
] as const;

export default function ServiciosPage() {
  const printerService = services.find((s) => s.slug === "impresion-3d");
  const coreServices = services.filter((s) => s.slug !== "impresion-3d");

  return (
    <>
      <section className="page-hero relative overflow-hidden border-b border-white/10 text-white">
        <PageHeroBackdrop />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-light">
            Oferta del taller · {site.location}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[0.95] sm:text-5xl lg:text-6xl">
            Servicios
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-blue-light">
            Cada servicio abre una consulta directa por WhatsApp con el trabajo
            que usted eligió.
          </p>
        </div>
      </section>

      {/* Apartado destacado: Impresión 3D integrada en paleta clara */}
      {printerService ? (
        <section
          className="border-b border-mist/80 bg-[#eef3fa] py-10 sm:py-12"
          aria-labelledby="servicio-3d-titulo"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <ScrollReveal className="relative overflow-hidden rounded-3xl border border-mist bg-white p-6 shadow-md sm:p-10">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-ember/30 bg-ember/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-ember">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                    Nuevo equipamiento en el taller
                  </span>
                  <h2
                    id="servicio-3d-titulo"
                    className="mt-4 font-display text-4xl font-bold leading-none text-navy sm:text-5xl"
                  >
                    {printerService.name} para prototipos y moldes
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-steel">
                    {printerService.description}
                  </p>

                  <div className="mt-7 grid gap-4 sm:grid-cols-3">
                    {printerHighlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-mist bg-paper p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-light hover:bg-white hover:shadow-md"
                      >
                        <div className="h-0.5 w-8 rounded-full bg-ember" aria-hidden="true" />
                        <h3 className="mt-3 font-display text-lg font-semibold text-navy">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-5 text-steel">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <WhatsappLink
                      message={serviceWhatsappMessage(printerService.name)}
                      variant="green"
                    >
                      Consultar Impresión 3D por WhatsApp
                    </WhatsappLink>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-mist shadow-sm">
                    <MediaSlot
                      variant="catalog"
                      label="Impresora 3D adquirida por el taller y ejemplos de prototipos"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      ) : null}

      {/* Servicios principales del taller */}
      <div className="bg-paper py-10 sm:py-14">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="space-y-6">
            {coreServices.map((service, index) => (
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
      </div>
    </>
  );
}
