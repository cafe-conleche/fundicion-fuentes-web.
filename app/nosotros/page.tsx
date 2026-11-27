import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HistoryTimeline } from "@/components/history-timeline";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WhatsappLink } from "@/components/whatsapp-link";
import { WorkshopFilm } from "@/components/workshop-film";
import { generalWhatsappMessage, nosotrosVideoSrc, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description: `Historia, valores y equipo de ${site.name}, taller de fundición en ${site.location}.`,
};

const values = [
  {
    number: "01",
    title: "Honradez en cada trato",
    text: "Evaluamos cada pieza con transparencia: si un trabajo requiere condiciones especiales o no es viable, se lo decimos con claridad desde el primer contacto.",
  },
  {
    number: "02",
    title: "Oficio con experiencia",
    text: "El conocimiento del moldeo, la colada y el ajuste en torno se ha construido en el piso del taller en Masaya, atendiendo piezas para trabajo real.",
  },
  {
    number: "03",
    title: "Trato directo sin intermediarios",
    text: "Quien atiende su consulta conoce el taller y el proceso. La comunicación es directa por WhatsApp o en nuestras instalaciones.",
  },
] as const;

const workshopSpaces = [
  {
    title: "El equipo humano",
    caption: "Personal del taller en Masaya junto a las cajas de moldeo.",
    image: "/images/EmpleadosTodos2.jpeg",
    alt: "Equipo completo de Fundición Fuentes en el taller.",
  },
  {
    title: "Área de fundición y moldeo",
    caption: "Espacio operativo donde se preparan moldes y se realiza la colada.",
    image: "/images/InicioTaller.jpg",
    alt: "Área de trabajo y moldeo en Fundición Fuentes.",
  },
  {
    title: "Maquinaria de apoyo",
    caption: "Torno industrial para rectificado y ajuste cuando la pieza lo requiere.",
    image: "/images/PinachoMaquina.jpeg",
    alt: "Torno Pinacho en el taller de Fundición Fuentes.",
  },
] as const;

export default function NosotrosPage() {
  return (
    <>
      {/* Presentación + Video mejorado */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-deep via-navy to-navy-deep text-white">
        <div className="steel-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-light">
              {site.location}
            </span>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[0.95] sm:text-6xl">
              {site.name}
            </h1>
            <p className="mt-5 max-w-md text-lg leading-8 text-blue-light">
              Un taller de fundición construido con trabajo constante, palabra
              cumplida y trato directo con cada cliente.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#historia-titulo"
                className="btn bg-white text-navy hover:bg-blue-light"
              >
                Recorrer la historia ↓
              </a>
              <WhatsappLink message={generalWhatsappMessage} variant="green">
                Hablar con el taller
              </WhatsappLink>
            </div>
          </div>

          <div className="relative min-w-0 lg:col-span-7">
            <div
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-blue/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy-darker shadow-2xl">
              <WorkshopFilm
                src={nosotrosVideoSrc}
                label="Trabajo real en el taller: elaboración y proceso de pieza en Fundición Fuentes"
                hideCaption
                className="[&>div]:rounded-none [&>div]:shadow-none [&>div]:ring-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-navy-darker/95 px-4 py-3 text-xs text-blue-light">
                <span className="inline-flex items-center gap-2 font-semibold text-white">
                  <span className="h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
                  Proceso en el taller
                </span>
                <span>Elaboración de pieza · {site.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Línea de tiempo interactiva */}
      <HistoryTimeline />

      {/* Principios del taller: Honradez y Experiencia */}
      <section className="bg-white py-12 sm:py-16">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Nuestra forma de trabajar</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-navy sm:text-5xl">
              Honradez y experiencia en cada pieza
            </h2>
            <p className="mt-4 text-base leading-7 text-steel">
              Más allá de la técnica, quienes confían en el taller buscan un
              interlocutor serio que responda por su trabajo.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {values.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-mist bg-paper p-6 transition-all hover:border-blue-light hover:shadow-md"
              >
                <span className="font-display text-3xl font-bold text-ember">
                  {item.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-steel">{item.text}</p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* El equipo y el espacio */}
      <section className="border-t border-mist/80 bg-paper py-12 sm:py-16">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">El taller por dentro</p>
              <h2 className="mt-3 font-display text-4xl font-bold text-navy sm:text-5xl">
                Equipo y espacio de trabajo
              </h2>
            </div>
            <Link href="/contacto" className="btn btn-outline w-fit">
              Ver ubicación y contacto
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {workshopSpaces.map((space) => (
              <figure
                key={space.title}
                className="overflow-hidden rounded-2xl border border-mist bg-white shadow-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-deep">
                  <Image
                    src={space.image}
                    alt={space.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <h3 className="font-display text-xl font-semibold text-navy">
                    {space.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-steel">
                    {space.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
