"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#f8faff] px-4 text-center text-[#0f172a]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2563eb]">
          Fundición Fuentes
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#1e3a8a]">
          Ocurrió un error en la aplicación
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#64748b]">
          Recargue la página para continuar navegando en el sitio.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg bg-[#1e3a8a] px-6 py-3 text-sm font-semibold text-white"
        >
          Recargar sitio
        </button>
      </body>
    </html>
  );
}
