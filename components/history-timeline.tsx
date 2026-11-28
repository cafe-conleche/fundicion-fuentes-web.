import Image from "next/image";
import { ScrollReveal } from "@/components/scroll-reveal";

const chapters = [
  {
    id: "comienzo",
    step: "01",
    era: "Los primeros años",
    title: "El inicio del taller en Masaya",
    text: "Aquí empieza cada pieza: el espacio, el horno y el metal por fundir. Los primeros años de trabajo se forjaron con esfuerzo, dedicación y trato directo en el piso del taller.",
    highlight: "Oficio artesanal e industrial transmitido desde el origen.",
    image: "/images/InicioTaller.jpg",
    alt: "Fundadores del taller con una pieza fundida.",
  },
  {
    id: "fundicion",
    step: "02",
    era: "El oficio",
    title: "Un oficio que se sostiene con honradez",
    text: "La historia del taller es fundir metal y entregar la pieza a quien la necesita. Ese gesto es la base de nuestra casa, cumpliendo con palabra en cada colada.",
    highlight: "Trayectoria construida trabajo a trabajo, sin promesas vacías.",
    image: "/images/InicioTaller3.jpg",
    alt: "Colada en el taller de Fundición Fuentes.",
  },
  {
    id: "evolucion",
    step: "03",
    era: "El paso de los años",
    title: "Del molde al torno en el mismo lugar",
    text: "Con el tiempo la maquinaria de torno acompañó a la pieza fundida, permitiendo perfeccionar ajustes, medidas y acabados sin salir del taller.",
    highlight: "Fundición y maquinado integrados bajo un mismo techo.",
    image: "/images/PinachoMaquina.jpeg",
    alt: "Torno del taller de Fundición Fuentes.",
  },
  {
    id: "presente",
    step: "04",
    era: "Hoy y futuro",
    title: "Un equipo consolidado que sigue el metal",
    text: "Hoy el taller reúne experiencia acumulada y nuevas herramientas como la impresión 3D para prototipos y modelos base, manteniendo la misma exigencia en cada entrega.",
    highlight: "Experiencia comprobada abierta a nuevas tecnologías.",
    image: "/images/FOTO_ACTUAL.jpg",
    alt: "Equipo actual del taller de Fundición Fuentes.",
  },
] as const;

export function HistoryTimeline() {
  return (
    <section
      className="border-y border-mist/80 bg-[#eef3fa] py-14 sm:py-18"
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
            Recorrido continuo por las etapas que han dado forma al taller. Los años exactos y fundadores se integrarán tras su validación oficial.
          </p>
        </div>

        {/* Línea de tiempo vertical animada al scroll (sin requerir clics) */}
        <div className="relative mt-12">
          {/* Eje central en desktop / izquierdo en móvil */}
          <div
            className="pointer-events-none absolute top-4 bottom-4 left-4 w-0.5 bg-gradient-to-b from-navy via-blue to-navy-deep lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-10 lg:space-y-12">
            {chapters.map((chapter, index) => {
              const reversed = index % 2 === 1;
              return (
                <li key={chapter.id} className="relative pl-12 lg:pl-0">
                  {/* Nodo de etapa */}
                  <span
                    className="absolute top-6 left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-navy font-display text-xs font-bold text-white shadow-md ring-2 ring-blue/30 lg:left-1/2"
                    aria-hidden="true"
                  >
                    {chapter.step}
                  </span>

                  <ScrollReveal delayMs={index * 70}>
                    <article className="group relative overflow-hidden rounded-2xl border border-mist bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-light hover:shadow-xl lg:grid lg:grid-cols-12">

                      <div
                        className={`relative aspect-[4/3] overflow-hidden bg-navy-deep lg:col-span-6 lg:aspect-auto lg:min-h-[19rem] ${
                          reversed ? "lg:order-2" : ""
                        }`}
                      >
                        <Image
                          src={chapter.image}
                          alt={chapter.alt}
                          fill
                          sizes="(min-width: 1024px) 48vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-navy-darker/75 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        <span className="absolute bottom-3 left-3 rounded-full bg-navy-darker/85 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-blue-light backdrop-blur-sm">
                          {chapter.era}
                        </span>
                      </div>

                      <div
                        className={`relative flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 ${
                          reversed ? "lg:order-1" : ""
                        }`}
                      >
                        <span
                          className="pointer-events-none absolute right-4 bottom-2 select-none font-display text-7xl font-bold leading-none text-navy/[0.04]"
                          aria-hidden="true"
                        >
                          {chapter.step}
                        </span>
                        <p className="eyebrow text-blue">Etapa {chapter.step}</p>
                        <h3 className="mt-2.5 font-display text-2xl font-bold text-navy sm:text-3xl">
                          {chapter.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-steel sm:text-base sm:leading-7">
                          {chapter.text}
                        </p>
                        <div className="mt-4 rounded-xl border border-mist bg-paper px-4 py-3">
                          <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-blue">
                            Lo que define esta etapa
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-navy">
                            {chapter.highlight}
                          </p>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
