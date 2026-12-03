'use client';

import { useState, type FormEvent } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function validateClient() {
    const errors: Record<string, string> = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    if (name.length < 2 || name.length > 100) {
      errors.name = "Ingresa tu nombre (entre 2 y 100 caracteres).";
    }
    if (!EMAIL_REGEX.test(email) || email.length > 150) {
      errors.email = "Ingresa un correo electrónico válido.";
    }
    if (subject.length < 3 || subject.length > 150) {
      errors.subject = "Ingresa un asunto (entre 3 y 150 caracteres).";
    }
    if (message.length < 10 || message.length > 3000) {
      errors.message = "El mensaje debe tener entre 10 y 3000 caracteres.";
    }

    return errors;
  }

  function handleChange(field: keyof typeof INITIAL_VALUES, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setFeedback("Por favor corrige los campos marcados.");
      return;
    }

    setStatus("submitting");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedback(data.error || "No se pudo enviar el mensaje.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "¡Mensaje enviado con éxito!");
      setValues(INITIAL_VALUES);
    } catch {
      setStatus("error");
      setFeedback("Error de red al enviar el mensaje. Intenta nuevamente.");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-slate-800 bg-slate-950/75 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase">
            Nombre
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            className={inputCls}
            placeholder="Tu nombre completo"
            required
          />
          {fieldErrors.name && (
            <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase">
            Correo Electrónico
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={inputCls}
            placeholder="tu@email.com"
            required
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase">
          Asunto
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={values.subject}
          onChange={(e) => handleChange("subject", e.target.value)}
          aria-invalid={Boolean(fieldErrors.subject)}
          className={inputCls}
          placeholder="¿De qué te gustaría hablar?"
          required
        />
        {fieldErrors.subject && (
          <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.subject}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          className={inputCls}
          placeholder="Cuéntame sobre tu idea, alcance o necesidades técnicas..."
          required
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.message}</p>
        )}
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm ${
            status === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : "border-rose-500/40 bg-rose-500/10 text-rose-300"
          }`}
        >
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Enviando..." : "Enviar Mensaje"}
      </button>
    </form>
  );
}
