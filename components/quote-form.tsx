"use client";

import { useRef, useState, type FormEvent } from "react";
import { quoteEmail, whatsappHref } from "@/lib/site";

function buildQuoteMessage(data: FormData): {
  name: string;
  message: string;
} {
  const name = String(data.get("nombre") ?? "").trim().slice(0, 100);
  const phone = String(data.get("telefono") ?? "").trim().slice(0, 30);
  const email = String(data.get("correo") ?? "").trim().slice(0, 120);
  const piece = String(data.get("pieza") ?? "").trim().slice(0, 140);
  const detail = String(data.get("detalle") ?? "").trim().slice(0, 1500);

  const message = [
    "Hola, deseo cotizar una pieza con Fundición Fuentes.",
    `Nombre: ${name}`,
    `Teléfono: ${phone}`,
    `Correo: ${email}`,
    `Pieza o trabajo: ${piece}`,
    `Detalle: ${detail}`,
  ].join("\n");

  return { name, message };
}

export function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function readValidatedForm(): { name: string; message: string } | null {
    const form = formRef.current;
    if (!form) return null;
    if (!form.reportValidity()) return null;

    const { name, message } = buildQuoteMessage(new FormData(form));
    if (!name) {
      setError("Complete los campos requeridos antes de enviar.");
      return null;
    }
    setError(null);
    return { name, message };
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = readValidatedForm();
    if (!payload) return;

    const subject = encodeURIComponent(`Cotización · ${payload.name}`);
    const body = encodeURIComponent(payload.message);
    const href = quoteEmail
      ? `mailto:${quoteEmail}?subject=${subject}&body=${body}`
      : `mailto:?subject=${subject}&body=${body}`;
    window.location.href = href;
    setSent(true);
  }

  function onWhatsappSubmit() {
    const payload = readValidatedForm();
    if (!payload) return;
    window.open(whatsappHref(payload.message), "_blank", "noopener,noreferrer");
  }

  async function onCopySummary() {
    const payload = readValidatedForm();
    if (!payload) return;
    try {
      await navigator.clipboard.writeText(payload.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setError("No se pudo copiar automáticamente. Use el envío por correo o WhatsApp.");
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="mt-6 space-y-4">
      <label className="block text-sm font-semibold text-navy">
        Nombre
        <input
          name="nombre"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="Su nombre o empresa"
          className="mt-1 w-full rounded-lg border border-mist bg-paper px-3 py-2.5 text-base font-normal text-ink outline-none focus:border-blue"
        />
      </label>
      <label className="block text-sm font-semibold text-navy">
        Teléfono
        <input
          name="telefono"
          type="tel"
          required
          maxLength={30}
          autoComplete="tel"
          placeholder="Ej. +505 8888 0000"
          className="mt-1 w-full rounded-lg border border-mist bg-paper px-3 py-2.5 text-base font-normal text-ink outline-none focus:border-blue"
        />
      </label>
      <label className="block text-sm font-semibold text-navy">
        Correo
        <input
          name="correo"
          type="email"
          required
          maxLength={120}
          autoComplete="email"
          placeholder="correo@ejemplo.com"
          className="mt-1 w-full rounded-lg border border-mist bg-paper px-3 py-2.5 text-base font-normal text-ink outline-none focus:border-blue"
        />
      </label>
      <label className="block text-sm font-semibold text-navy">
        Pieza o trabajo
        <input
          name="pieza"
          required
          maxLength={140}
          placeholder="Ej. Carcasa, rejilla, maquinado..."
          className="mt-1 w-full rounded-lg border border-mist bg-paper px-3 py-2.5 text-base font-normal text-ink outline-none focus:border-blue"
        />
      </label>
      <label className="block text-sm font-semibold text-navy">
        Detalle
        <textarea
          name="detalle"
          required
          maxLength={1500}
          rows={4}
          placeholder="Cantidad aproximada, medidas o uso de la pieza"
          className="mt-1 w-full rounded-lg border border-mist bg-paper px-3 py-2.5 text-base font-normal text-ink outline-none focus:border-blue"
        />
      </label>

      {error ? (
        <p className="text-sm font-medium text-ember" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
        <button type="submit" className="btn btn-primary flex-1">
          Enviar por correo
        </button>
        <button
          type="button"
          onClick={onWhatsappSubmit}
          className="btn btn-whatsapp flex-1"
        >
          Enviar por WhatsApp
        </button>
      </div>

      <button
        type="button"
        onClick={onCopySummary}
        className="w-full rounded-lg border border-mist bg-paper px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-blue hover:text-blue"
      >
        {copied ? "Resumen copiado al portapapeles" : "Copiar resumen de cotización"}
      </button>

      {sent ? (
        <p className="text-sm leading-6 text-steel" role="status">
          {quoteEmail
            ? "Se abrió su correo con el mensaje dirigido al taller. Envíelo desde allí. El sitio no guarda la cotización."
            : "Se abrió su correo con el mensaje listo. El correo oficial del taller está pendiente: elija el destinatario al enviar, o use el botón de WhatsApp."}
        </p>
      ) : null}
    </form>
  );
}
