import type { Metadata } from "next";
import Image from "next/image";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { QuoteForm } from "@/components/quote-form";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WhatsappLink } from "@/components/whatsapp-link";
import { generalWhatsappMessage, site, whatsappNumber } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacto y cotización de ${site.name} en ${site.location}.`,
};

const mapSrc =
  "https://maps.google.com/maps?q=Fundicion+Fuentes+Masaya&z=16&hl=es&output=embed";

const mapExternalHref =
  "https://maps.google.com/?q=Fundicion+Fuentes+Masaya";

const wazeHref =
  "https://waze.com/ul?q=Fundicion+Fuentes+Masaya&navigate=yes";

const quoteTips = [
  "Indique si cuenta con muestra física, plano o medidas aproximadas.",
  "Mencione la cantidad de piezas o si se trata de un trabajo unitario.",
  "Cuéntenos en qué equipo o entorno trabajará la pieza.",
] as const;

export default function ContactoPage() {
  return (
    <>
      {/* Encabezado */}
      <section className="page-hero relative overflow-hidden border-b border-white/10 text-white">
        <PageHeroBackdrop />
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
          </div>
        </div>
      </section>

      {/* Tarjeta única de contacto directo por WhatsApp */}
      <section className="border-y border-mist/80 bg-[#eef3fa] py-8">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-mist border-l-4 border-l-whatsapp bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-whatsapp-dark">
                Atención directa por WhatsApp
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
                {whatsappNumber.trim()
                  ? whatsappNumber
                  : "Canal directo de cotización y consultas"}
              </p>
              <p className="mt-1 text-sm text-steel">
                Km 30.8 Masaya-Granada, Masaya · Lun-Vie 8:00 AM – 5:00 PM · Sáb 8:00 AM – 2:00 PM
              </p>
            </div>
            <WhatsappLink
              message={generalWhatsappMessage}
              variant="green"
              className="w-full shrink-0 sm:w-auto"
            >
              Abrir WhatsApp
            </WhatsappLink>
          </div>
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
              El mapa ubica {site.location}. Nuestra dirección exacta es Km 30.8
              Masaya-Granada, Masaya.
            </p>

            <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-mist bg-navy-deep shadow-sm">
              <Image
                src="/images/FOTOempresa.jpeg"
                alt="Fachada del taller de Fundición Fuentes"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>

            <figure className="mt-6 overflow-hidden rounded-2xl border border-mist bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-mist px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                  Mapa · {site.location}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={wazeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-blue hover:text-navy"
                  >
                    Abrir en Waze
                  </a>
                  <span className="text-mist" aria-hidden="true">|</span>
                  <a
                    href={mapExternalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-blue hover:text-navy"
                  >
                    Google Maps →
                  </a>
                </div>
              </div>
              <iframe
                title={`Mapa de ${site.location}`}
                src={mapSrc}
                className="h-72 w-full border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <figcaption className="border-t border-mist bg-paper px-4 py-3 text-xs text-steel">
                {site.location}. Dirección: Km 30.8 Masaya-Granada, Masaya.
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
