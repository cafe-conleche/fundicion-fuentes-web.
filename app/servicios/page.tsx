import type { Metadata } from "next";
import { MediaSlot } from "@/components/media-slot";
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
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-deep via-navy to-navy-deep text-white">
        <div className="steel-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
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

      {/* Apartado destacado: Nueva Impresora 3D */}
      {printerService ? (
        <section
          className="bg-paper py-8 sm:py-10"
          aria-labelledby="servicio-3d-titulo"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-darker via-navy-deep to-navy px-6 py-12 text-white shadow-xl sm:px-10 md:py-14">
              <div className="steel-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
              <ScrollReveal className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-ember/50 bg-ember/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white">
                    <span className="h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
                    Nuevo equipamiento en el taller
                  </span>
                  <h2
                    id="servicio-3d-titulo"
                    className="mt-4 font-display text-4xl font-bold leading-none sm:text-5xl"
                  >
                    {printerService.name} para prototipos y moldes
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-blue-light">
                    {printerService.description}
                  </p>

                  <div className="mt-7 grid gap-4 sm:grid-cols-3">
                    {printerHighlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-white/10 bg-white/[0.05] p-4"
                      >
                        <h3 className="font-display text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-5 text-blue-light/85">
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
                  <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                    <MediaSlot
                      variant="catalog"
                      label="Impresora 3D adquirida por el taller y ejemplos de prototipos"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ) : null}

      {/* Servicios principales del taller */}
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <ScrollReveal>
          <div className="space-y-6">
            {coreServices.map((service, index) => (
              <ServiceRow
                key={service.slug}
                name={service.name}
                description={service.description}
                whatsappMessage={serviceWhatsappMessage(service.name)}
                reverse={index % 2 === 1}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </>
  );
}
