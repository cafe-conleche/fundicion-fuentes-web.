import Image from "next/image";
import { ScrollReveal } from "@/components/scroll-reveal";

const chapters = [
  {
    id: "comienzo",
    step: "01",
    era: "1985 · Fundación",
    title: "El inicio del taller con Jorge Fuentes",
    text: "En 1985, Jorge Fuentes funda el Taller de Fundición Fuentes en el kilómetro 30.8 de la carretera Masaya–Granada, iniciando la fabricación de piezas fundidas para atender la demanda industrial de Nicaragua.",
    highlight: "Origen familiar forjado en el horno, la arena de moldeo y el trato directo.",
    image: "/images/InicioTaller.jpg",
    alt: "Fundadores del taller con una pieza fundida.",
  },
  {
    id: "fundicion",
    step: "02",
    era: "Consolidación industrial",
    title: "Hierro colado, aluminio y bronce para trabajo pesado",
    text: "Con décadas de servicio continuo en el mercado nicaragüense, el taller se consolidó atendiendo a industrias mineras, metalmecánicas y de movimiento de tierras con piezas confiables y duraderas.",
    highlight: "Más de tres décadas y media de respaldo en sectores industriales exigentes.",
    image: "/images/InicioTaller3.jpg",
    alt: "Colada en el taller de Fundición Fuentes.",
  },
  {
    id: "evolucion",
    step: "03",
    era: "Mecanizado integral",
    title: "Tornos, fresadoras y taladros bajo un mismo techo",
    text: "La incorporación de maquinaria de mecanizado permitió acompañar cada pieza fundida con rectificado, perforado y ajuste dimensional en el propio taller.",
    highlight: "Fundición y mecanizado de metales integrados en un solo proceso.",
    image: "/images/PinachoMaquina.jpeg",
    alt: "Torno del taller de Fundición Fuentes.",
  },
  {
    id: "presente",
    step: "04",
    era: "Presente y continuidad",
    title: "Legado continuo bajo la dirección de Javier Fuentes",
    text: "Hoy, con Javier Fuentes —hijo del fundador— al frente y un equipo comprometido, el taller suma más de 40 años de oficio incorporando nuevas herramientas como la impresión 3D para prototipos y moldes.",
    highlight: "Tradición desde 1985 abierta a soluciones modernas para la industria.",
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
            <p className="eyebrow">Historia y trayectoria · Desde 1985</p>
            <h2
              id="historia-titulo"
              className="mt-3 max-w-2xl font-display text-4xl font-bold text-navy sm:text-5xl"
            >
              Más de cuatro décadas de oficio en Masaya
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-steel">
            Desde 1985 fabricando piezas industriales en Nicaragua, evolucionando de la fundición tradicional al mecanizado integral y prototipado.
          </p>
        </div>

        {/* Línea de tiempo vertical animada al scroll */}
        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute top-4 bottom-4 left-3 w-0.5 bg-gradient-to-b from-navy via-blue to-navy-deep sm:left-4 lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-10 lg:space-y-12">
            {chapters.map((chapter, index) => {
              const reversed = index % 2 === 1;
              return (
                <li key={chapter.id} className="relative pl-9 sm:pl-12 lg:pl-0">
                  <span
                    className="absolute top-6 left-3 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-navy shadow-md ring-2 ring-ember/25 sm:left-4 lg:left-1/2"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-ember" />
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
                        className={`flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 ${
                          reversed ? "lg:order-1" : ""
                        }`}
                      >
                        <p className="eyebrow text-blue">{chapter.era}</p>
                        <h3 className="mt-2.5 font-display text-2xl font-bold text-navy sm:text-3xl">
                          {chapter.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-steel sm:text-base sm:leading-7">
                          {chapter.text}
                        </p>
                        <div className="mt-4 rounded-xl border border-mist bg-paper px-4 py-3">
                          <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ember">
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
