import type { Metadata } from "next";
import { ContactFacts } from "@/components/contact-facts";
import { MediaSlot } from "@/components/media-slot";
import { QuoteForm } from "@/components/quote-form";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WhatsappLink } from "@/components/whatsapp-link";
import { generalWhatsappMessage, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacto y cotización de ${site.name} en ${site.location}.`,
};

const mapSrc =
  "https://maps.google.com/maps?q=Masaya%2C%20Nicaragua&z=13&hl=es&output=embed";

const mapExternalHref =
  "https://maps.google.com/?q=Masaya%2C%20Nicaragua";

const quoteTips = [
  "Indique si cuenta con muestra física, plano o medidas aproximadas.",
  "Mencione la cantidad de piezas o si se trata de un trabajo unitario.",
  "Cuéntenos en qué equipo o entorno trabajará la pieza.",
] as const;

export default function ContactoPage() {
  return (
    <>
      {/* Encabezado */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-deep via-navy to-navy-deep text-white">
        <div className="steel-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-light">
            {site.location}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[0.95] sm:text-5xl lg:text-6xl">
            Hable con el taller
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-blue-light">
            Atención directa para cotizaciones, consultas de catálogo, maquinado
            e impresión 3D. Elija el canal que le resulte más cómodo.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#cotizacion"
              className="btn bg-white text-navy hover:bg-blue-light"
            >
              Ir al formulario ↓
            </a>
            <WhatsappLink message={generalWhatsappMessage} variant="green">
              Escribir por WhatsApp
            </WhatsappLink>
          </div>
        </div>
      </section>

      {/* Tarjetas de datos del taller */}
      <section className="border-y border-mist/80 bg-[#eef3fa]">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-10">
          <ContactFacts />
        </div>
      </section>

      {/* Ubicación + Formulario */}
      <section className="bg-paper py-12 sm:py-16">
        <ScrollReveal className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <p className="eyebrow">Ubicación</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
              Dónde está el taller
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-steel">
              La fotografía de fachada se publicará cuando el taller la entregue.
              El mapa ubica {site.location}; la dirección exacta se confirmará
              próximamente.
            </p>

            <MediaSlot
              variant="banner"
              label="Fachada del taller, vista desde la calle"
              className="mt-6 rounded-2xl border border-mist shadow-sm"
            />

            <figure className="mt-6 overflow-hidden rounded-2xl border border-mist bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-mist px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                  Mapa de referencia · {site.location}
                </span>
                <a
                  href={mapExternalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-blue hover:text-navy"
                >
                  Abrir en Google Maps →
                </a>
              </div>
              <iframe
                title={`Mapa de ${site.location}`}
                src={mapSrc}
                className="h-72 w-full border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <figcaption className="border-t border-mist bg-paper px-4 py-3 text-xs text-steel">
                {site.location}. Dirección exacta: pendiente de confirmación.
              </figcaption>
            </figure>
          </div>

          <div
            id="cotizacion"
            className="scroll-mt-28 rounded-2xl border border-mist bg-white p-6 shadow-md sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-ember" aria-hidden="true" />
              <span className="h-1 w-4 rounded-full bg-blue-mid" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
              Solicitar cotización
            </h2>
            <p className="mt-2 text-sm leading-6 text-steel">
              Complete los datos. Puede enviar el mensaje por correo, abrirlo
              directo en WhatsApp o copiar el resumen. El sitio no almacena sus datos.
            </p>

            <div className="mt-5 rounded-xl border border-mist bg-[#eef3fa] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                ¿Qué ayuda a cotizar más rápido?
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-5 text-steel">
                {quoteTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <span className="font-bold text-ember" aria-hidden="true">·</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <QuoteForm />
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
