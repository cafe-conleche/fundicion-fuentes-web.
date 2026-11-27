import Link from "next/link";
import { WhatsappLink } from "@/components/whatsapp-link";
import { generalWhatsappMessage } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-24">
      {/* Número grande decorativo */}
      <p
        className="pointer-events-none select-none font-display text-[8rem] font-bold leading-none text-navy/[0.07] sm:text-[12rem]"
        aria-hidden="true"
      >
        404
      </p>

      <div className="-mt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
          Página no encontrada
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-navy sm:text-5xl">
          Este enlace no existe
        </h1>
        <p className="mt-4 max-w-md text-base leading-7 text-steel">
          La dirección que visitó no corresponde a ninguna sección del sitio
          de Fundición Fuentes. Es posible que el enlace esté desactualizado
          o que haya un error en la URL.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="btn btn-primary px-6 py-3"
          >
            ← Volver al inicio
          </Link>
          <WhatsappLink message={generalWhatsappMessage} variant="green">
            Contactar por WhatsApp
          </WhatsappLink>
        </div>

        {/* Links de navegación rápida */}
        <nav className="mt-10 border-t border-mist pt-8" aria-label="Páginas principales">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-steel">
            Páginas principales
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
            {[
              { href: "/productos", label: "Productos" },
              { href: "/servicios", label: "Servicios" },
              { href: "/nosotros", label: "Nosotros" },
              { href: "/contacto", label: "Contacto" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg border border-mist bg-white px-4 py-3 font-medium text-navy transition-all hover:border-blue hover:text-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
