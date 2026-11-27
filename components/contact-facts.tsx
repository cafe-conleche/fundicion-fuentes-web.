import { contactFacts, type ContactFact } from "@/lib/site";

export function ContactFacts({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const facts = contactFacts();
  const onDark = tone === "dark";

  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map((fact) => (
        <Fact key={fact.id} fact={fact} onDark={onDark} />
      ))}
    </dl>
  );
}

function Fact({ fact, onDark }: { fact: ContactFact; onDark: boolean }) {
  let displayValue = fact.value;
  if (onDark && fact.id === "horario") {
    displayValue = "Lun-Vie: 8:00 AM - 5:00 PM\nSáb: 8:00 AM - 2:00 PM";
  }

  return (
    <div
      className={`min-w-0 rounded-2xl border p-5 transition-all ${
        onDark
          ? "border-white/15 bg-white/[0.06] text-white"
          : fact.emphasis
            ? "border-blue/25 border-l-4 border-l-ember bg-white shadow-sm"
            : "border-mist bg-white shadow-sm"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <dt
          className={`text-xs font-semibold uppercase tracking-[0.16em] ${
            onDark ? "text-blue-light" : "text-steel"
          }`}
        >
          {fact.label}
        </dt>
        <span
          className={`rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] ${
            fact.pending
              ? onDark
                ? "bg-white/10 text-blue-light"
                : "bg-paper text-steel"
              : "bg-whatsapp/15 text-whatsapp-dark"
          }`}
        >
          {fact.pending ? "Por confirmar" : "Activo"}
        </span>
      </div>
      <dd
        className={`mt-3 font-display font-bold leading-snug whitespace-pre-line ${
          fact.emphasis
            ? onDark
              ? "text-2xl text-white sm:text-3xl"
              : "text-2xl text-navy sm:text-3xl"
            : onDark
              ? "text-xl text-white"
              : "text-lg text-navy sm:text-xl"
        }`}
      >
        {displayValue}
      </dd>
    </div>
  );
}
