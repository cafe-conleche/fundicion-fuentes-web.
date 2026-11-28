"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MediaSlot } from "@/components/media-slot";

type ProductGalleryProps = {
  productName: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function ProductGallery({
  productName,
  imageSrc,
  imageAlt,
}: ProductGalleryProps) {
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
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-mist bg-white shadow-sm">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt || productName}
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover"
            priority
          />
        ) : (
          <MediaSlot
            variant="catalog"
            label={`${productName} — vista principal`}
            className="h-full w-full !aspect-auto"
          />
        )}
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-navy-darker/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-navy"
          aria-label={`Ampliar imagen de ${productName}`}
        >
          Ampliar vista
        </button>
      </div>

      {zoomOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-darker/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={productName}
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/20 bg-navy-deep shadow-2xl"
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
            <div className="relative aspect-[4/3] w-full">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt={imageAlt || productName}
                  fill
                  sizes="100vw"
                  className="object-contain bg-navy-darker"
                />
              ) : (
                <MediaSlot
                  variant="catalog"
                  label={`${productName} — vista principal`}
                  className="h-full w-full !aspect-auto"
                />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
