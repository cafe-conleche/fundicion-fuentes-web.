import type { Metadata } from "next";
import { HistoryTimeline } from "@/components/history-timeline";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WorkshopFilm } from "@/components/workshop-film";
import { nosotrosVideoSrc, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description: `Historia, valores y equipo de ${site.name}, taller de fundición en ${site.location}.`,
};

const values = [
  {
    number: "01",
    title: "Honradez en cada trato",
    tag: "Transparencia",
    text: "Evaluamos cada pieza con claridad: si un trabajo requiere condiciones especiales o no es viable, se lo decimos desde el primer contacto.",
  },
  {
    number: "02",
    title: "Oficio con experiencia",
    tag: "Precisión",
    text: "El conocimiento del moldeo, la colada y el ajuste en torno se ha construido en el piso del taller en Masaya, atendiendo piezas para trabajo real.",
  },
  {
    number: "03",
    title: "Trato directo sin intermediarios",
    tag: "Cercanía",
    text: "Quien atiende su consulta conoce el taller y el proceso. La comunicación es directa por WhatsApp o en nuestras instalaciones.",
  },
] as const;

export default function NosotrosPage() {
  return (
    <>
      {/* Presentación + Video con marco limpio */}
      <section className="page-hero relative overflow-hidden border-b border-white/10 text-white">
        <PageHeroBackdrop showVideo={false} />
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
            </div>
          </div>

          <div className="relative min-w-0 lg:col-span-7">
            <div
              className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 rounded-2xl border border-white/25"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20">
              <WorkshopFilm
                src={nosotrosVideoSrc}
                label="Trabajo real en el taller: elaboración y proceso de pieza en Fundición Fuentes"
                hideCaption
                className="[&>div]:rounded-none [&>div]:shadow-none [&>div]:ring-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Línea de tiempo vertical animada al scroll */}
      <HistoryTimeline />

      {/* Principios del taller */}
      <section className="bg-white py-14 sm:py-18">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Nuestra forma de trabajar</p>
              <h2 className="mt-3 font-display text-4xl font-bold text-navy sm:text-5xl">
                Honradez y experiencia en cada pieza
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-steel">
              Más allá de la técnica, quienes confían en el taller buscan un
              interlocutor serio que responda por su trabajo.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((item) => (
              <article
                key={item.number}
                className="group relative overflow-hidden rounded-2xl border border-mist bg-paper p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-light hover:bg-white hover:shadow-xl"
              >
                <span
                  className="pointer-events-none absolute -right-2 -bottom-4 select-none font-display text-8xl font-bold leading-none text-navy/[0.04] transition-colors group-hover:text-navy/[0.08]"
                  aria-hidden="true"
                >
                  {item.number}
                </span>

                <div className="relative flex items-center justify-between gap-3">
                  <span className="font-display text-3xl font-bold text-navy">
                    {item.number}
                  </span>
                  <span className="rounded-full border border-mist bg-white px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-navy">
                    {item.tag}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-2xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-6 text-steel">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
