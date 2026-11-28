"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { WhatsappLink } from "@/components/whatsapp-link";
import { generalWhatsappMessage } from "@/lib/site";

const stages = [
  {
    id: "requerimiento",
    step: "01",
    label: "Requerimiento",
    title: "Evaluamos la muestra",
    text: "Partimos de su pieza física, plano o necesidad en planta para definir el trabajo.",
    image: "/images/InicioTaller.jpg",
    alt: "Espacio de trabajo en el taller de Fundición Fuentes.",
  },
  {
    id: "moldeo",
    step: "02",
    label: "Moldeo",
    title: "Molde en arena",
    text: "Conformamos el molde con la geometría exacta para recibir el metal fundido.",
    image: "/images/PiezaArena3.jpeg",
    alt: "Pieza circular con álabes sobre molde de arena en el taller.",
  },
  {
    id: "colada",
    step: "03",
    label: "Colada",
    title: "Vertido del metal",
    text: "El metal fundido llena cada cavidad del molde en las cajas preparadas en taller.",
    image: "/images/Fundicion.jpeg",
    alt: "Cajas de moldeo con metal recién vertido en los bebederos.",
  },
  {
    id: "maquinado",
    step: "04",
    label: "Maquinado",
    title: "Ajuste en torno",
    text: "Rectificamos medidas, superficies y acabados cuando la pieza lo requiere.",
    image: "/images/ElaboracionMaquina.jpeg",
    alt: "Pieza metálica montada en el plato del torno.",
  },
] as const;

export function ProcessShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      className="border-y border-mist/80 bg-[#eef3fa] py-14 md:py-20"
      aria-labelledby="proceso-titulo"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">El oficio paso a paso</p>
            <h2
              id="proceso-titulo"
              className="mt-3 font-display text-3xl font-bold leading-none text-navy sm:text-4xl"
            >
              Del molde a la pieza terminada
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-steel">
            Cuatro etapas continuas en el taller en Masaya, desde la evaluación inicial hasta el acabado final.
          </p>
        </div>

        {/* Flujo de 4 tarjetas visibles simultáneamente con ciclo automático */}
        <div className="relative mt-10">
          <div
            className="pointer-events-none absolute top-28 right-12 left-12 hidden h-0.5 bg-blue/25 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, index) => {
              const active = index === activeIndex;
              return (
                <article
                  key={stage.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-500 ${
                    active
                      ? "-translate-y-1.5 border-blue shadow-xl ring-1 ring-blue/20"
                      : "border-mist shadow-sm hover:-translate-y-1 hover:border-blue-light hover:shadow-lg"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
                    <Image
                      src={stage.image}
                      alt={stage.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className={`object-cover transition-transform duration-700 ${
                        active ? "scale-105" : "group-hover:scale-105"
                      }`}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-navy-darker/80 via-navy-darker/15 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white transition-colors ${
                          active ? "bg-blue" : "bg-navy-darker/80"
                        }`}
                      >
                        {stage.step} · {stage.label}
                      </span>
                    </div>
                  </div>

                  <div className="relative flex flex-1 flex-col p-5">
                    <span
                      className="pointer-events-none absolute right-3 bottom-1 select-none font-display text-6xl font-bold leading-none text-navy/[0.04]"
                      aria-hidden="true"
                    >
                      {stage.step}
                    </span>
                    <h3 className="relative font-display text-xl font-bold text-navy">
                      {stage.title}
                    </h3>
                    <p className="relative mt-2 text-sm leading-6 text-steel">
                      {stage.text}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <WhatsappLink message={generalWhatsappMessage} variant="green">
            Cotizar un trabajo
          </WhatsappLink>
          <Link href="/servicios" className="btn btn-outline">
            Ver servicios
          </Link>
        </div>
      </div>
    </section>
  );
}
