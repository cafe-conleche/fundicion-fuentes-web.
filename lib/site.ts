export const site = {
  name: "Fundición Fuentes",
  shortName: "Fuentes",
  location: "Masaya, Nicaragua",
  address: "Kilómetro 30.8 carretera Masaya–Granada, Nicaragua",
  foundedYear: 1985,
  founder: "Jorge Fuentes",
  owner: "Javier Fuentes",
  tagline:
    "Taller industrial fundado en 1985. Fundición de hierro colado, aluminio y bronce y mecanizado de piezas.",
  description:
    "Taller de Fundición Fuentes en Masaya, Nicaragua (Km 30.8 carretera Masaya–Granada). Desde 1985 fabricamos piezas industriales en hierro colado, aluminio y bronce, con servicios de mecanizado para minería, metalmecánica y movimiento de tierras.",
  demo: false,
} as const;

/**
 * Origen público del sitio. Se define con NEXT_PUBLIC_SITE_URL cuando haya dominio.
 * Sin esa variable, sitemap, robots y metadata usan el origen local.
 */
export function siteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return "http://localhost:3000";

  try {
    const url = new URL(configured);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return "http://localhost:3000";
    }
    const path = url.pathname.replace(/\/$/, "");
    return `${url.origin}${path}`;
  } catch {
    return "http://localhost:3000";
  }
}

/** Vacío hasta que el taller confirme el número oficial. */
export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

/** Vacío hasta que el taller confirme el correo de cotizaciones. */
export const quoteEmail = process.env.NEXT_PUBLIC_QUOTE_EMAIL ?? "";

export type ContactFact = {
  id: "ubicacion" | "whatsapp" | "horario" | "direccion";
  label: string;
  value: string;
  pending: boolean;
  emphasis?: boolean;
};

/** Solo datos presentes en el sitio. Horario y dirección ya confirmados. */
export function contactFacts(): ContactFact[] {
  const hasWhatsapp = whatsappNumber.trim().length > 0;
  return [
    {
      id: "ubicacion",
      label: "Ubicación",
      value: site.location,
      pending: false,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: hasWhatsapp ? whatsappNumber : "Pendiente",
      pending: !hasWhatsapp,
      emphasis: true,
    },
    {
      id: "horario",
      label: "Horario",
      // CAMBIO: Días completos y minutos incluidos para un look más profesional
      value: "Lunes a Viernes: 8:00 AM - 5:00 PM\nSábado: 8:00 AM - 2:00 PM", 
      pending: false,
    },
    {
      id: "direccion",
      label: "Dirección",
      value: "Km 30.8 Masaya-Granada, Masaya",
      pending: false,
    },
  ];
}

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/productos", label: "Productos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
] as const;

/**
 * Iconos de redes. Los href de plataforma son provisionales hasta que el taller
 * entregue el perfil real. WhatsApp usa el enlace de conversación del sitio.
 */
export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100063478004802", label: "Facebook de Fundición Fuentes" },
  { name: "Instagram", href: "https://www.instagram.com/fundicion_fuentes/", label: "Instagram de Fundición Fuentes" },
  { name: "WhatsApp", href: "https://wa.me/", label: "WhatsApp de Fundición Fuentes" },
] as const;

export const categories = [
  {
    slug: "piezas-industriales",
    name: "Piezas industriales",
    description:
      "Elementos de uso en planta y maquinaria. Las fichas técnicas se publicarán cuando el taller las valide.",
  },
  {
    slug: "metalmecanica",
    name: "Metalmecánica",
    description:
      "Piezas asociadas a trabajo metalmecánico. Contenido de demostración, sin datos de aleación ni medidas.",
  },
  {
    slug: "alcantarillado-urbano",
    name: "Alcantarillado y urbano",
    description:
      "Componentes de uso urbano e hidráulico. Las fotografías oficiales faltan; se muestran marcadores de catálogo.",
  },
  {
    slug: "piezas-a-medida",
    name: "Piezas a medida",
    description:
      "Trabajos según requerimiento del cliente. Cada pieza se cotiza de forma particular.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

// AQUÍ ESTÁN TUS PRODUCTOS REALES CON SUS FOTOS
export const products = [
  {
    slug: "engranaje-32",
    name: "Engranaje de 32” con piñón de ataque",
    category: "piezas-industriales" as CategorySlug,
    description: "Fundición y mecanizado de engranajes de gran tamaño en hierro gris para transmisión de fuerza en maquinaria pesada.",
    imageSrc: "/images/Engranaje32.jpeg",
    imageAlt: "Engranaje de 32 pulgadas con piñón de ataque",
  },
  {
    slug: "juego-helicoidales-bomba-aceite",
    name: "Juego de helicoidales pequeños para bomba de aceite",
    category: "piezas-industriales" as CategorySlug,
    description: "Fundición y mecanizado de juego de helicoidales. A la izquierda se muestra la pieza desgastada original y a la derecha las piezas nuevas fabricadas a medida.",
    imageSrc: "/images/rotorEngranaje.jpeg",
    imageAlt: "Juego de helicoidales para bomba de aceite, pieza desgastada y piezas nuevas",
  },
  {
    slug: "campana-media-transporte",
    name: "Campana a media para transporte pesado y liviano",
    category: "metalmecanica" as CategorySlug,
    description: "Fabricación de campanas de freno en hierro fundido para vehículos de transporte. Piezas resistentes y mecanizadas a la medida.",
    imageSrc: "/images/CAMPANA.jpg",
    imageAlt: "Campana de freno para transporte pesado y liviano",
  },
  // ... el resto de productos de demostración (puedes dejarlos o borrarlos)
  {
    slug: "pieza-de-repuesto-demo",
    name: "Pieza de repuesto",
    category: "metalmecanica" as CategorySlug,
    description: "Ejemplo de producto desactivable desde el futuro panel. Hoy solo ilustra la navegación del catálogo.",
    imageAlt: "Marcador visual de catálogo para pieza de repuesto. Fotografía oficial pendiente.",
  },
  {
    slug: "tapa-urbana-demo",
    name: "Tapa urbana",
    category: "alcantarillado-urbano" as CategorySlug,
    description: "Categoría urbana de demostración. No se afirma peso, norma ni medida hasta contar con datos del taller.",
    imageAlt: "Marcador visual de catálogo para tapa urbana. Fotografía oficial pendiente.",
  },
  {
    slug: "rejilla-de-piso-demo",
    name: "Rejilla de piso",
    category: "alcantarillado-urbano" as CategorySlug,
    description: "Producto de ejemplo para el muestrario. La fotografía real se cargará cuando exista archivo autorizado.",
    imageAlt: "Marcador visual de catálogo para rejilla de piso. Fotografía oficial pendiente.",
  },
  {
    slug: "pieza-segun-plano-demo",
    name: "Pieza según plano",
    category: "piezas-a-medida" as CategorySlug,
    description: "Representa trabajos a partir de un requerimiento del cliente. La cotización se hace por WhatsApp.",
    imageAlt: "Marcador visual de catálogo para pieza según plano. Fotografía oficial pendiente.",
  },
  {
    slug: "recuperacion-de-pieza-demo",
    name: "Recuperación de pieza",
    category: "piezas-a-medida" as CategorySlug,
    description: "Ejemplo de servicio-producto a medida. Sin plazos ni precios hasta que el taller los confirme.",
    imageAlt: "Marcador visual de catálogo para recuperación de pieza. Fotografía oficial pendiente.",
  },
] as const;

// CAMBIO: Definimos el tipo Product manualmente para que imageSrc e imageAlt sean opcionales
export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  description: string;
  imageSrc?: string;
  imageAlt: string;
};

// AQUÍ ESTÁN LOS SERVICIOS CON SUS FOTOS
export const services = [
  {
    slug: "fundicion-de-metales",
    name: "Fundición de metales",
    description:
      "Fabricación de piezas industriales mediante fundición en hierro colado, aluminio y bronce, atendiendo a los sectores minero, metalmecánico y de movimiento de tierras.",
    imageSrc: "/images/FundicionMetales.png",
  },
  {
    slug: "moldeado-personalizado",
    name: "Moldeado personalizado",
    description:
      "Preparación de moldes en arena según muestra física, plano o requerimiento específico del cliente.",
    imageSrc: "/images/MoldeadoPerson.png",
  },
  {
    slug: "maquinado",
    name: "Maquinado",
    description:
      "Servicios de mecanizado, rectificado y ajuste de piezas con tornos, fresadoras y taladros industriales.",
  },
  {
    slug: "mantenimiento",
    name: "Mantenimiento",
    description:
      "Recuperación, ajuste y apoyo de mantenimiento para componentes y piezas metálicas de maquinaria industrial.",
  },
  {
    slug: "impresion-3d",
    name: "Impresión 3D",
    description:
      "Nuevo servicio del taller para prototipos, modelos base de moldeo y piezas en impresión 3D. Materiales y alcances se confirman al cotizar.",
  },
] as const;

export type Service = (typeof services)[number];

export function getCategory(slug: string) {
  return categories.find((item) => item.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((item) => item.slug === slug);
}

export function productsByCategory(slug: CategorySlug) {
  return products.filter((item) => item.category === slug);
}

export function whatsappHref(message: string) {
  const text = encodeURIComponent(message);
  if (whatsappNumber) {
    const digits = whatsappNumber.replace(/\D/g, "");
    return `https://api.whatsapp.com/send?phone=${digits}&text=${text}`;
  }
  return `https://api.whatsapp.com/send?text=${text}`;
}

export function productWhatsappMessage(name: string) {
  return `Hola, deseo consultar sobre el producto ${name} de Fundición Fuentes.`;
}

export function serviceWhatsappMessage(name: string) {
  return `Hola, deseo consultar sobre el servicio ${name} de Fundición Fuentes.`;
}

export const generalWhatsappMessage =
  "Hola, deseo cotizar una pieza con Fundición Fuentes.";

/**
 * Video del taller (mp4, webm, YouTube o Vimeo).
 * Vacío hasta que lo entreguen. Se puede definir con NEXT_PUBLIC_WORKSHOP_VIDEO.
 */
export const workshopVideoSrc = "/images/FundicionPieza.mp4";
export const nosotrosVideoSrc = "/images/ElaboracionPieza.mp4";