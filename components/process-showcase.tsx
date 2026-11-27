"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { WhatsappLink } from "@/components/whatsapp-link";
import { generalWhatsappMessage } from "@/lib/site";

const stages = [
  {
    id: "requerimiento",
    step: "01",
    label: "Requerimiento",
    title: "Evaluamos la pieza o muestra",
    text: "Partimos de su muestra física, plano o necesidad en planta para definir cómo abordar el trabajo en el taller.",
    image: "/images/InicioTaller.jpg",
    alt: "Espacio de trabajo en el taller de Fundición Fuentes.",
  },
  {
    id: "moldeo",
    step: "02",
    label: "Moldeo",
    title: "Preparación del molde en arena",
    text: "Se conforma el molde con la geometría requerida para recibir el metal fundido con precisión de oficio.",
    image: "/images/PiezaArena3.jpeg",
    alt: "Pieza circular con álabes sobre molde de arena en el taller.",
  },
  {
    id: "colada",
    step: "03",
    label: "Colada",
    title: "Fundición y vertido del metal",
    text: "El metal fundido llena cada cavidad del molde en las cajas preparadas en el piso del taller.",
    image: "/images/Fundicion.jpeg",
    alt: "Cajas de moldeo con metal recién vertido en los bebederos.",
  },
  {
    id: "maquinado",
    step: "04",
    label: "Maquinado",
    title: "Acabado y ajuste en torno",
    text: "Cuando la pieza lo requiere, pasa al torno para rectificar medidas, superficies y ajustes finales.",
    image: "/images/ElaboracionMaquina.jpeg",
    alt: "Pieza metálica montada en el plato del torno.",
  },
] as const;

export function ProcessShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex];

  return (
    <section
      className="border-y border-mist/80 bg-[#eef3fa] py-12 sm:py-14 md:py-16"
      aria-labelledby="proceso-titulo"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">El oficio paso a paso</p>
            <h2
              id="proceso-titulo"
              className="mt-3 font-display text-4xl font-bold leading-none text-navy sm:text-5xl"
            >
              Del molde a la pieza terminada
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-steel">
            Seleccione cada etapa para ver cómo toma forma una pieza dentro del taller en Masaya.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Selector de etapas */}
          <div className="space-y-3 lg:col-span-5" role="tablist" aria-label="Etapas del proceso">
            {stages.map((stage, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all duration-200 ${
                    active
                      ? "border-navy/25 border-l-4 border-l-ember bg-white shadow-md"
                      : "border-mist bg-white/65 hover:border-blue-light hover:bg-white"
                  }`}
                >
                  <span
                    className={`font-display text-2xl font-bold leading-none ${
                      active ? "text-ember" : "text-steel-mid group-hover:text-navy"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-display text-xl font-semibold ${
                        active ? "text-navy" : "text-ink/80 group-hover:text-navy"
                      }`}
                    >
                      {stage.label}
                    </p>
                    {active ? (
                      <p className="mt-1.5 text-sm leading-6 text-steel">
                        {stage.text}
                      </p>
                    ) : null}
                  </div>
                </button>
              );
            })}

            <div className="flex flex-wrap gap-3 pt-3">
              <WhatsappLink message={generalWhatsappMessage} variant="green">
                Cotizar un trabajo
              </WhatsappLink>
              <Link href="/servicios" className="btn btn-outline">
                Ver servicios
              </Link>
            </div>
          </div>

          {/* Visor visual de la etapa */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-mist bg-navy-deep shadow-lg">
              <Image
                key={current.id}
                src={current.image}
                alt={current.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-darker/90 via-navy-darker/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-ember px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white">
                  Etapa {current.step}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {current.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
