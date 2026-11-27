"use client";

import Image from "next/image";
import { useState } from "react";

const chapters = [
  {
    id: "origen",
    step: "01",
    label: "El origen",
    era: "Inicio del taller · Año por confirmar",
    title: "Un taller nacido del oficio en Masaya",
    text: "Fundición Fuentes surge en Masaya alrededor del trabajo directo con el horno, la arena de moldeo y el metal fundido. La fecha exacta de fundación y los nombres de quienes iniciaron la casa se integrarán aquí cuando el taller los valide.",
    highlight: "Oficio artesanal e industrial transmitido desde el piso del taller.",
    image: "/images/InicioTaller.jpg",
    alt: "Interior del taller de Fundición Fuentes en Masaya.",
  },
  {
    id: "consolidacion",
    step: "02",
    label: "Consolidación",
    era: "Años de trabajo continuo",
    title: "La palabra dada en cada colada",
    text: "Con el paso de los años, el taller se ganó la confianza de clientes locales e industriales cumpliendo con lo acordado: revisar cada requerimiento con honradez, explicar lo que sí se puede fundir y entregar piezas funcionales.",
    highlight: "Trayectoria construida trabajo a trabajo, sin promesas que no se puedan sostener.",
    image: "/images/Fundicion.jpeg",
    alt: "Cajas de moldeo con metal recién vertido en el taller.",
  },
  {
    id: "maquinado",
    step: "03",
    label: "Maquinado",
    era: "Evolución técnica",
    title: "Del molde al torno en el mismo lugar",
    text: "La incorporación de maquinaria de torno permitió complementar la fundición con acabados y ajustes mecánicos en el propio taller, reduciendo traslados y cuidando la precisión final de las piezas.",
    highlight: "Fundición y maquinado integrados bajo un mismo techo.",
    image: "/images/PinachoMaquina.jpeg",
    alt: "Torno Pinacho instalado en el taller de Fundición Fuentes.",
  },
  {
    id: "hoy",
    step: "04",
    label: "Hoy y futuro",
    era: "Presente del taller",
    title: "El equipo actual y nuevas herramientas",
    text: "Hoy el taller combina la experiencia de su equipo en Masaya con nuevas capacidades como la impresión 3D para prototipos y modelos base, manteniendo el trato directo y honesto de siempre.",
    highlight: "Experiencia acumulada abierta a nuevas tecnologías de apoyo.",
    image: "/images/EmpleadosTodos2.jpeg",
    alt: "Equipo de trabajo de Fundición Fuentes reunido en el taller.",
  },
] as const;

export function HistoryTimeline() {
  const [index, setIndex] = useState(0);
  const chapter = chapters[index];
  const progressPercent = ((index + 1) / chapters.length) * 100;

  function go(next: number) {
    setIndex((next + chapters.length) % chapters.length);
  }

  return (
    <section
      className="border-y border-mist/80 bg-[#eef3fa] py-12 sm:py-16 md:py-20"
      aria-labelledby="historia-titulo"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Historia y trayectoria</p>
            <h2
              id="historia-titulo"
              className="mt-3 max-w-2xl font-display text-4xl font-bold text-navy sm:text-5xl"
            >
              Años de oficio en Masaya
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-steel">
            Recorra las etapas del taller. Los datos históricos puntuales (año exacto y fundadores) se completarán con la validación oficial de la familia.
          </p>
        </div>

        {/* Barra de progreso + selector de etapas */}
        <div className="mt-8">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-mist">
            <div
              className="h-full rounded-full bg-gradient-to-r from-navy via-blue to-ember transition-all duration-500 motion-reduce:transition-none"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div
            className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4"
            role="tablist"
            aria-label="Etapas de la historia del taller"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                go(index + 1);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                go(index - 1);
              }
            }}
          >
            {chapters.map((item, itemIndex) => {
              const active = itemIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`historia-tab-${item.id}`}
                  aria-selected={active}
                  aria-controls="historia-panel"
                  onClick={() => setIndex(itemIndex)}
                  className={`group rounded-xl border p-4 text-left transition-all duration-200 ${
                    active
                      ? "border-navy/25 border-b-4 border-b-ember bg-white shadow-md"
                      : "border-mist bg-white/70 hover:border-blue-light hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display text-xl font-bold ${
                        active ? "text-ember" : "text-steel-mid group-hover:text-navy"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-steel">
                      {item.era.split("·")[0].trim()}
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 font-display text-lg font-semibold ${
                      active ? "text-navy" : "text-ink/80 group-hover:text-navy"
                    }`}
                  >
                    {item.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel principal interactivo */}
        <div
          id="historia-panel"
          role="tabpanel"
          aria-labelledby={`historia-tab-${chapter.id}`}
          key={chapter.id}
          className="history-panel mt-6 overflow-hidden rounded-2xl border border-mist bg-white shadow-md"
        >
          <div className="grid lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden bg-navy-deep lg:col-span-7 lg:aspect-auto lg:min-h-[24rem]">
              <Image
                src={chapter.image}
                alt={chapter.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-darker/75 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <span className="rounded-full bg-navy-darker/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-light backdrop-blur-sm">
                  {chapter.era}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <p className="eyebrow text-blue">Etapa {chapter.step}</p>
                <h3 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
                  {chapter.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-steel">{chapter.text}</p>
                <div className="mt-5 rounded-xl border border-mist bg-paper p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                    Lo que define esta etapa
                  </p>
                  <p className="mt-1 text-sm leading-6 text-ink/85">
                    {chapter.highlight}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-mist pt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mist bg-paper text-xl text-navy transition hover:border-navy hover:bg-navy hover:text-white"
                    aria-label="Etapa anterior"
                    onClick={() => go(index - 1)}
                  >
                    <span aria-hidden="true">‹</span>
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mist bg-paper text-xl text-navy transition hover:border-navy hover:bg-navy hover:text-white"
                    aria-label="Siguiente etapa"
                    onClick={() => go(index + 1)}
                  >
                    <span aria-hidden="true">›</span>
                  </button>
                </div>
                <p className="text-sm font-semibold text-steel">
                  Etapa {index + 1} de {chapters.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
