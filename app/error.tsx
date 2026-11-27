"use client";

import Link from "next/link";
import { WhatsappLink } from "@/components/whatsapp-link";
import { generalWhatsappMessage } from "@/lib/site";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
        Error inesperado
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold text-navy sm:text-5xl">
        No pudimos cargar esta sección
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-steel">
        Ocurrió un problema temporal al mostrar esta página. Puede reintentar o
        volver al inicio del sitio de Fundición Fuentes.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className="btn btn-primary px-6 py-3">
          Reintentar
        </button>
        <Link href="/" className="btn btn-outline px-6 py-3">
          Volver al inicio
        </Link>
        <WhatsappLink message={generalWhatsappMessage} variant="green">
          WhatsApp
        </WhatsappLink>
      </div>
    </div>
  );
}
