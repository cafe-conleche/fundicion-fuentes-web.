import Image from "next/image";
import { MediaSlot } from "@/components/media-slot";
import { WhatsappLink } from "@/components/whatsapp-link";

type ServiceRowProps = {
  name: string;
  description: string;
  whatsappMessage: string;
  imageSrc?: string;
  reverse?: boolean;
};

export function ServiceRow({
  name,
  description,
  whatsappMessage,
  imageSrc,
  reverse = false,
}: ServiceRowProps) {
  return (
    <article
      className={`group grid items-center gap-6 border-b border-mist/80 pb-6 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-10 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Imagen compacta */}
      <div className="relative h-52 w-full overflow-hidden rounded-2xl bg-navy-deep shadow-sm sm:h-60 lg:col-span-5">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={`Proceso: ${name}`}
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
        ) : (
          <MediaSlot
            variant="service"
            label={`Proceso: ${name}`}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Texto editorial abierto con línea lateral */}
      <div className="flex flex-col justify-center lg:col-span-7">
        <div className="border-l-2 border-ember pl-4">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ember">
            Servicio del taller
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-navy sm:text-3xl">
            {name}
          </h2>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-6 text-steel sm:text-base sm:leading-7">
          {description}
        </p>
        <div className="mt-4">
          <WhatsappLink message={whatsappMessage} variant="ghost" className="w-fit py-2 text-sm">
            Consultar por WhatsApp
          </WhatsappLink>
        </div>
      </div>
    </article>
  );
}
