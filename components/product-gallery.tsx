"use client";

import { useEffect, useState } from "react";
import { MediaSlot } from "@/components/media-slot";

type ProductGalleryProps = {
  productName: string;
};

export function ProductGallery({ productName }: ProductGalleryProps) {
  const views = [
    { id: "principal", label: `${productName} — vista principal` },
    { id: "acabado", label: `${productName} — detalle de acabado` },
    { id: "taller", label: `${productName} — contexto en taller` },
    { id: "angulo", label: `${productName} — otra vista de la pieza` },
  ];

  const [selected, setSelected] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomOpen]);

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-mist">
        <MediaSlot variant="product" label={views[selected].label} />
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-navy-darker/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-navy"
          aria-label={`Ampliar vista: ${views[selected].label}`}
        >
          Ampliar vista
        </button>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2" role="tablist" aria-label="Vistas de la pieza">
        {views.map((view, idx) => {
          const active = idx === selected;
          return (
            <button
              key={view.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(idx)}
              className={`overflow-hidden rounded-lg border-2 text-left transition ${
                active ? "border-blue ring-2 ring-blue/25" : "border-transparent opacity-80 hover:opacity-100"
              }`}
              aria-label={view.label}
            >
              <MediaSlot
                variant="product"
                label={view.label}
                quiet
                className="!aspect-square"
              />
            </button>
          );
        })}
      </div>

      {zoomOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-darker/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={views[selected].label}
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/20 bg-navy-deep shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-darker/80 text-lg font-bold text-white hover:bg-ember"
              aria-label="Cerrar vista ampliada"
            >
              ✕
            </button>
            <MediaSlot variant="product" label={views[selected].label} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
