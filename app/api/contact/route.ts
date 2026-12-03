import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, entry] of ipBuckets) {
    if (entry.resetAt <= now) {
      ipBuckets.delete(key);
    }
  }

  const existing = ipBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function validatePayload(body: ContactPayload) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};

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

  return { name, email, subject, message, errors };
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Solicitud inválida. Se esperaba JSON." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam: si un bot llena el campo oculto, simular éxito silencioso.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, message: "¡Mensaje enviado con éxito! Te responderé pronto." },
      { status: 200 }
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error:
          "Has enviado demasiados mensajes en poco tiempo. Intenta nuevamente en unos minutos.",
      },
      { status: 429 }
    );
  }

  const { name, email, subject, message, errors } = validatePayload(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { error: "Revisa los campos del formulario.", fieldErrors: errors },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "El servicio de correo aún no está configurado en el servidor (falta RESEND_API_KEY). Puedes escribirme directamente a juannausan123@gmail.com.",
      },
      { status: 503 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || "juannausan123@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portafolio <onboarding@resend.dev>";

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portafolio] ${subject}`,
        text: `Nombre: ${name}\nCorreo: ${email}\nAsunto: ${subject}\n\nMensaje:\n${message}`,
        html: `
          <h2>Nuevo mensaje desde tu portafolio</h2>
          <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
          <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
          <p><strong>Asunto:</strong> ${escapeHtml(subject)}</p>
          <hr />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        `,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error("Resend API error:", resendResponse.status, errorText);
      return NextResponse.json(
        { error: "No se pudo enviar el mensaje en este momento. Intenta de nuevo más tarde." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, message: "¡Mensaje enviado con éxito! Te responderé pronto." },
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Error de conexión al enviar el mensaje." },
      { status: 500 }
    );
  }
}
