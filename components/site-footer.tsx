import Image from "next/image";
import Link from "next/link";
import { CopyrightYear } from "@/components/copyright-year";
import { SocialLinks } from "@/components/social-links";
import { contactFacts, nav, site } from "@/lib/site";

export function SiteFooter() {
  const facts = contactFacts().filter((fact) => fact.id !== "whatsapp");

  return (
    <footer className="relative mt-auto bg-gradient-to-b from-navy-deep to-navy-darker text-white">
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-blue-light/35 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-12 md:py-14">
        {/* Marca */}
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="/images/logo-taller.png"
              alt={site.name}
              width={48}
              height={48}
              className="h-12 w-auto object-contain"
            />
            <span>
              <span className="block font-display text-2xl font-bold uppercase tracking-[0.1em] text-white">
                {site.name}
              </span>
              <span className="block text-xs font-medium text-blue-light">
                {site.location}
              </span>
            </span>
          </Link>
          <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1 w-8 rounded-full bg-ember" />
            <span className="h-1 w-4 rounded-full bg-blue-mid" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-blue-light/85">
            {site.tagline}
          </p>
          <div className="mt-5">
            <SocialLinks variant="footer" />
          </div>
        </div>

        {/* Navegación */}
        <div className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-light">
            Navegación
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-white/80 transition-all hover:translate-x-0.5 hover:text-white"
                >
                  <span className="text-blue-mid" aria-hidden="true">›</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-light">
            Información del taller
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {facts.map((fact) => {
              const displayValue =
                fact.id === "horario"
                  ? "Lun-Vie: 8:00 AM - 5:00 PM\nSáb: 8:00 AM - 2:00 PM"
                  : fact.value;

              return (
                <li
                  key={fact.id}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
                >
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-blue-light/80">
                    {fact.label}
                  </span>
                  <span className="mt-1 block whitespace-pre-line text-sm font-medium text-white/95">
                    {displayValue}
                  </span>
                </li>
              );
            })}
            <li className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
              <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-blue-light/80">
                Cotizaciones
              </span>
              <Link
                href="/contacto#cotizacion"
                className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-white transition-colors hover:text-blue-light"
              >
                Ir al formulario →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/10 bg-black/20 px-4 py-4 text-xs text-blue-light/75 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p>
            © <CopyrightYear /> {site.name}. {site.location}.
          </p>
          <a
            href="#contenido"
            className="font-semibold text-blue-light/90 transition-colors hover:text-white"
          >
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
