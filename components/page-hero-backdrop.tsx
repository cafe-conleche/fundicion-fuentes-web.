type PageHeroBackdropProps = {
  showVideo?: boolean;
};

export function PageHeroBackdrop({ showVideo = true }: PageHeroBackdropProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="steel-grid absolute inset-0 opacity-20" />

      {/* Difuminado atmosférico de fragua y acero */}
      <div className="absolute -top-28 -right-20 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.32)_0%,rgba(37,99,235,0.12)_45%,transparent_72%)] blur-3xl" />
      {showVideo ? (
        <div className="absolute right-8 bottom-[-7rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(238,28,36,0.22)_0%,rgba(245,158,11,0.08)_45%,transparent_72%)] blur-3xl" />
      ) : null}

      {/* Haz diagonal sutil de brillo metálico */}
      <div className="absolute inset-y-0 right-0 w-2/3 -skew-x-12 translate-x-1/4 bg-gradient-to-l from-white/[0.06] via-blue-light/[0.04] to-transparent" />
    </div>
  );
}
