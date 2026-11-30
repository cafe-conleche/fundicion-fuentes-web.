import type { Metadata } from "next";
import { HistoryTimeline } from "@/components/history-timeline";
import { PageHeroBackdrop } from "@/components/page-hero-backdrop";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WorkshopFilm } from "@/components/workshop-film";
import { nosotrosVideoSrc, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description: `Historia y principios del Taller de ${site.name}, fundado en 1985 en ${site.location}.`,
};

const values = [
  {
    title: "Calidad",
    text: "Brindar productos y servicios de fundición y mecanizado que satisfagan plenamente las necesidades de cada cliente.",
  },
  {
    title: "Transparencia",
    text: "Desarrollar procesos claros, confiables y apegados a la legalidad desde la evaluación de la pieza hasta su entrega.",
  },
  {
    title: "Compromiso",
    text: "Involucrar activamente a los trabajadores del taller para optimizar recursos y cumplir con cada entrega.",
  },
] as const;

export default function NosotrosPage() {
  return (
    <>
      {/* Presentación + Video compacto */}
      <section className="page-hero relative overflow-hidden border-b border-white/10 text-white">
        <PageHeroBackdrop showVideo={false} />
        <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-light">
              Desde 1985 · {site.location}
            </span>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[0.95] sm:text-6xl">
              Taller de {site.name}
            </h1>
            <p className="mt-4 max-w-md text-lg leading-8 text-blue-light">
              Empresa industrial fundada en 1985 por Jorge Fuentes, dedicada a la
              fabricación de piezas mediante fundición en hierro colado, aluminio
              y bronce y mecanizado de metales.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#historia-titulo"
                className="btn bg-white text-navy hover:bg-blue-light"
              >
                Recorrer la historia ↓
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6 lg:ml-auto lg:w-full lg:max-w-lg">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-navy-darker/90 shadow-xl">
              <WorkshopFilm
                src={nosotrosVideoSrc}
                label="Trabajo en el taller"
                hideCaption
                className="[&>div]:rounded-none [&>div]:shadow-none [&>div]:ring-0"
              />
              <p className="border-t border-white/10 px-4 py-2 text-xs font-medium text-blue-light/90">
                Trabajo en el taller · {site.name}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Línea de tiempo vertical */}
      <HistoryTimeline />

      {/* 3 Principios principales */}
      <section className="bg-white py-14 sm:py-16">
        <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Nuestra forma de trabajar</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
                Principios del taller
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-steel">
              Pilares que guían nuestra operación diaria en fundición y mecanizado de metales.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-mist bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-light hover:bg-white hover:shadow-xl"
              >
                <div className="h-1 w-10 rounded-full bg-ember" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-steel">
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
