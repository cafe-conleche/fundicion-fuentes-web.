"use client";

import { useRef, useState, type FormEvent } from "react";
import { whatsappHref } from "@/lib/site";

function buildQuoteData(data: FormData) {
  const nombre = String(data.get("nombre") ?? "").trim().slice(0, 100);
  const telefono = String(data.get("telefono") ?? "").trim().slice(0, 30);
  const correo = String(data.get("correo") ?? "").trim().slice(0, 120);
  const pieza = String(data.get("pieza") ?? "").trim().slice(0, 140);
  const detalle = String(data.get("detalle") ?? "").trim().slice(0, 1500);
  const website = String(data.get("website") ?? "").trim();

  const message = [
    "Hola, deseo cotizar una pieza con Fundición Fuentes.",
    `Nombre: ${nombre}`,
    `Teléfono: ${telefono}`,
    `Correo: ${correo}`,
    `Pieza o trabajo: ${pieza}`,
    `Detalle: ${detalle}`,
  ].join("\n");

  return { nombre, telefono, correo, pieza, detalle, website, message };
}

export function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function readValidatedForm() {
    const form = formRef.current;
    if (!form) return null;
    if (!form.reportValidity()) return null;

    const payload = buildQuoteData(new FormData(form));
    if (!payload.nombre) {
      setError("Complete los campos requeridos antes de enviar.");
      return null;
    }
    setError(null);
    return payload;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = readValidatedForm();
    if (!payload) return;

    setSubmitting(true);
    setStatusMessage(null);
    setError(null);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: payload.nombre,
          telefono: payload.telefono,
          correo: payload.correo,
          pieza: payload.pieza,
          detalle: payload.detalle,
          website: payload.website,
        }),
      });

      const result = (await res.json()) as {
        ok?: boolean;
        mode?: string;
        error?: string;
      };

      if (!res.ok || !result.ok) {
        setError(result.error || "No se pudo enviar la solicitud.");
        return;
      }

      formRef.current?.reset();
      setStatusMessage(
        result.mode === "sent"
          ? "Cotización enviada directamente al taller. Nos pondremos en contacto pronto."
          : "Solicitud recibida en modo prueba (sin RESEND_API_KEY configurada; revisa la consola del servidor).",
      );
    } catch {
      setError("Error de conexión al enviar. Intente nuevamente o use WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  function onWhatsappSubmit() {
    const payload = readValidatedForm();
    if (!payload) return;
    window.open(whatsappHref(payload.message), "_blank", "noopener,noreferrer");
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="mt-6 space-y-4">
      {/* Campo oculto anti-bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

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
        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary flex-1 disabled:opacity-60"
        >
          {submitting ? "Enviando..." : "Enviar cotización"}
        </button>
        <button
          type="button"
          onClick={onWhatsappSubmit}
          className="btn btn-whatsapp flex-1"
        >
          Enviar por WhatsApp
        </button>
      </div>

      {statusMessage ? (
        <p
          className="rounded-lg border border-whatsapp/30 bg-whatsapp/10 px-4 py-3 text-sm font-medium text-navy"
          role="status"
        >
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
