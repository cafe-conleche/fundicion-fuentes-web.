"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { WhatsappLink } from "@/components/whatsapp-link";
import { generalWhatsappMessage, site } from "@/lib/site";

const slides = [
  {
    id: "taller-equipo",
    shortLabel: "Equipo",
    image: "/images/EmpleadosTodos2.jpeg",
    imageAlt:
      "Equipo de Fundición Fuentes reunido en el taller, con cajas de moldeo al fondo.",
    eyebrow: `Taller de fundición · ${site.location}`,
    title: "El equipo del taller",
    text: "Fundición Fuentes, en Masaya. Desde aquí se entra al catálogo, a los servicios y a la cotización.",
    primaryHref: "/nosotros",
    primaryLabel: "Conocer el taller",
  },
  {
    id: "fundicion",
    shortLabel: "Colada",
    image: "/images/Fundicion.jpeg",
    imageAlt:
      "Cajas de moldeo de madera y arena con metal fundido brillante en los bebederos.",
    eyebrow: "Fundición",
    title: "Metal recién vertido",
    text: "Cajas de moldeo en el piso del taller, con el metal todavía caliente en los bebederos.",
    primaryHref: "/servicios",
    primaryLabel: "Ver servicios",
  },
  {
    id: "maquina",
    shortLabel: "Torno",
    image: "/images/PinachoMaquina.jpeg",
    imageAlt: "Torno Pinacho con cabina y panel de control, en el piso del taller.",
    eyebrow: "Maquinaria",
    title: "Torno en el taller",
    text: "Un torno Pinacho forma parte del equipo. El alcance de cada trabajo se confirma al cotizar.",
    primaryHref: "/productos",
    primaryLabel: "Ver productos",
  },
  {
    id: "pieza-arena",
    shortLabel: "Moldeo",
    image: "/images/PiezaArena3.jpeg",
    imageAlt: "Pieza circular de metal con álabes, sobre un molde de arena.",
    eyebrow: "Moldeo en arena",
    title: "Pieza sobre el molde",
    text: "Una pieza circular con álabes, recién salida del molde de arena. Cada trabajo se cotiza según el pedido.",
    primaryHref: "/contacto",
    primaryLabel: "Cotizar pieza",
  },
  {
    id: "elaboracion",
    shortLabel: "Maquinado",
    image: "/images/ElaboracionMaquina.jpeg",
    imageAlt: "Pieza metálica grande sujeta en el plato de un torno, en el taller.",
    eyebrow: "Trabajo en máquina",
    title: "Pieza montada en el torno",
    text: "Una pieza grande sujeta en el plato del torno, durante el trabajo en el taller.",
    primaryHref: "/servicios",
    primaryLabel: "Ver servicios",
  },
] as const;

const slideDurationMs = 7000;

export function HeroSlider() {
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: 0 });
  const [motion, setMotion] = useState<"unknown" | "reduce" | "ok">("unknown");
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const go = useCallback((next: number) => {
    setSlide((current) => {
      const normalized = (next + slides.length) % slides.length;
      if (normalized === current.index) return current;
      return { index: normalized, previous: current.index };
    });
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setMotion(media.matches ? "reduce" : "ok");
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (motion !== "ok" || paused) return;
    const timer = window.setTimeout(() => {
      go(index + 1);
    }, slideDurationMs);
    return () => window.clearTimeout(timer);
  }, [go, index, motion, paused]);

  return (
    <section
      className="hero-slider relative -mt-[4.5rem] h-[78vh] min-h-[44rem] text-white md:h-[min(88vh,760px)] md:min-h-0"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Presentación de Fundición Fuentes"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) < 45) return;
        go(delta < 0 ? index + 1 : index - 1);
      }}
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
      {slides.map((slide, slideIndex) => {
        const active = slideIndex === index;
        const leaving = slideIndex === previous && !active;
        return (
          <div
            key={slide.id}
            className={`relative hero-slide${active ? " is-active" : ""}${leaving ? " is-leaving" : ""}`}
            aria-hidden={!active}
            inert={!active}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              sizes="100vw"
              className="hero-photo object-cover"
              priority={slideIndex === 0}
            />

            <div className="absolute inset-0 hero-overlay" aria-hidden="true" />
            <div className="hero-copy absolute inset-0 flex items-end">
              <div className="mx-auto w-full max-w-6xl px-12 pb-24 pt-24 sm:px-14 md:px-16 md:pb-28 md:pt-28">
                <p className="eyebrow text-blue-light">{slide.eyebrow}</p>
                {active ? (
                  <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                ) : (
                  <p className="mt-4 max-w-3xl font-display text-3xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </p>
                )}
                <p className="mt-4 max-w-xl text-base leading-7 text-white sm:text-lg">
                  {slide.text}
                </p>
                <div className="mt-8 flex flex-col gap-3 md:flex-row">
                  <Link
                    href={slide.primaryHref}
                    className="btn bg-white text-navy hover:bg-blue-light"
                  >
                    {slide.primaryLabel}
                  </Link>
                  <WhatsappLink message={generalWhatsappMessage} variant="green">
                    Cotizar por WhatsApp
                  </WhatsappLink>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {motion === "ok" && !paused ? (
        <div className="slider-progress" key={index} aria-hidden="true" />
      ) : null}

      {/* Controles Anterior / Siguiente */}
      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Diapositiva anterior"
        className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy-darker/50 text-white backdrop-blur-sm transition hover:bg-navy/80 sm:inline-flex"
      >
        <span aria-hidden="true" className="text-2xl leading-none">‹</span>
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Siguiente diapositiva"
        className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy-darker/50 text-white backdrop-blur-sm transition hover:bg-navy/80 sm:inline-flex"
      >
        <span aria-hidden="true" className="text-2xl leading-none">›</span>
      </button>

      <div className="absolute bottom-5 left-0 right-0 z-20 mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:bottom-7">
        {/* Capítulos en desktop / puntos en móvil */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {slides.map((slide, slideIndex) => {
            const active = slideIndex === index;
            return (
              <button
                key={slide.id}
                type="button"
                className={`group flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "border-ember bg-navy-darker/80 text-white shadow-md"
                    : "border-white/20 bg-navy-darker/40 text-white/75 hover:border-white/50 hover:text-white"
                }`}
                aria-label={`Ir a la diapositiva ${slideIndex + 1}: ${slide.shortLabel}`}
                aria-current={active ? "true" : undefined}
                onClick={() => go(slideIndex)}
              >
                <span className={active ? "text-ember" : "text-blue-light/80"}>
                  {String(slideIndex + 1).padStart(2, "0")}
                </span>
                <span className="hidden md:inline">{slide.shortLabel}</span>
              </button>
            );
          })}
          {motion === "ok" ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Reanudar presentación" : "Pausar presentación"}
              aria-pressed={paused}
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-navy-darker/50 text-xs text-white backdrop-blur-sm transition hover:bg-navy/80"
            >
              {paused ? "▶" : "❚❚"}
            </button>
          ) : null}
        </div>

        <a
          href="#la-empresa"
          className="hidden items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-light/90 transition hover:text-white lg:inline-flex"
        >
          Explorar taller
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
