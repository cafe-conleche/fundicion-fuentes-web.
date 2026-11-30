import { NextRequest, NextResponse } from "next/server";

const rateMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const WINDOW_MS = 60_000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT) return true;
  entry.count += 1;
  return false;
}

function cleanField(value: unknown, maxLen: number): string {
  return String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function cleanMultiline(value: unknown, maxLen: number): string {
  return String(value ?? "").trim().slice(0, maxLen);
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Demasiadas solicitudes. Espere un minuto e intente nuevamente." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Solicitud inválida." },
      { status: 400 },
    );
  }

  // Honeypot anti-bots
  if (cleanField(body.website, 100)) {
    return NextResponse.json({ ok: true, mode: "accepted" });
  }

  const nombre = cleanField(body.nombre, 100);
  const telefono = cleanField(body.telefono, 30);
  const correo = cleanField(body.correo, 120);
  const pieza = cleanField(body.pieza, 140);
  const detalle = cleanMultiline(body.detalle, 1500);

  if (!nombre || !telefono || !correo || !pieza || !detalle) {
    return NextResponse.json(
      { ok: false, error: "Complete todos los campos requeridos." },
      { status: 400 },
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(correo)) {
    return NextResponse.json(
      { ok: false, error: "Ingrese un correo electrónico válido." },
      { status: 400 },
    );
  }

  const toEmail =
    process.env.QUOTE_TO_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_QUOTE_EMAIL?.trim() ||
    "";
  const resendKey = process.env.RESEND_API_KEY?.trim() || "";

  const textBody = [
    "Nueva solicitud de cotización — Taller de Fundición Fuentes",
    `Nombre: ${nombre}`,
    `Teléfono: ${telefono}`,
    `Correo: ${correo}`,
    `Pieza o trabajo: ${pieza}`,
    "",
    "Detalle:",
    detalle,
  ].join("\n");

  if (resendKey && toEmail) {
    const fromEmail =
      process.env.QUOTE_FROM_EMAIL?.trim() ||
      "Cotizaciones Web <onboarding@resend.dev>";

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: correo,
        subject: `Cotización web · ${pieza} (${nombre})`,
        text: textBody,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "No pudimos enviar el correo en este momento. Puede enviarnos su consulta por WhatsApp.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, mode: "sent" });
  }

  // Modo prueba local cuando aún no se configura RESEND_API_KEY
  console.info("[COTIZACION_PREVIEW]", {
    to: toEmail || "sin_correo_destino",
    nombre,
    telefono,
    correo,
    pieza,
  });

  return NextResponse.json({ ok: true, mode: "preview" });
}
