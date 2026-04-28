import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  project?: string;
  message?: string;
};

const CONTACT_WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL;
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

const LIMITS = {
  nameMax: 120,
  phoneMax: 32,
  emailMax: 254,
  projectMax: 200,
  messageMax: 5000,
  bodyMaxBytes: 32_000,
} as const;

const EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function normalizePhone(raw: string): string {
  return raw.replace(/\s+/g, " ").trim();
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return false;
  return /^[+\d][\d\s().-]{7,31}$/.test(phone);
}

function badRequest(message: string) {
  return NextResponse.json({ ok: false, message }, { status: 400 });
}

export async function POST(request: Request) {
  try {
    const contentLength = request.headers.get("content-length");
    if (contentLength && Number(contentLength) > LIMITS.bodyMaxBytes) {
      return badRequest("Requete trop volumineuse.");
    }

    const body = (await request.json()) as ContactPayload;
    const name = (body.name || "").trim();
    const phone = normalizePhone(body.phone || "");
    const project = (body.project || "").trim();
    const message = (body.message || "").trim();
    const email = (body.email || "").trim();

    if (!name || !phone || !project || !message) {
      return badRequest("Informations obligatoires manquantes.");
    }

    if (name.length < 2 || name.length > LIMITS.nameMax) {
      return badRequest("Nom invalide (2 a 120 caracteres).");
    }

    if (phone.length > LIMITS.phoneMax || !isValidPhone(phone)) {
      return badRequest("Numero de telephone invalide.");
    }

    if (project.length > LIMITS.projectMax) {
      return badRequest("Type de projet trop long.");
    }

    if (message.length > LIMITS.messageMax) {
      return badRequest("Message trop long (5000 caracteres max).");
    }

    if (email) {
      if (email.length > LIMITS.emailMax || !EMAIL_RE.test(email)) {
        return badRequest("Adresse email invalide.");
      }
    }

    let delivered = false;

    if (resend && CONTACT_TO_EMAIL && CONTACT_FROM_EMAIL) {
      const { error } = await resend.emails.send({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL,
        subject: `Nouveau devis AGDS - ${project}`,
        replyTo: email || undefined,
        text: [
          "Nouvelle demande de devis AGDS",
          `Date: ${new Date().toISOString()}`,
          `Nom: ${name}`,
          `Telephone: ${phone}`,
          `Email: ${email || "Non renseigne"}`,
          `Type de projet: ${project}`,
          "",
          "Message:",
          message,
        ].join("\n"),
      });

      if (error) {
        return NextResponse.json(
          { ok: false, message: "Envoi email indisponible temporairement." },
          { status: 502 },
        );
      }

      delivered = true;
    }

    if (CONTACT_WEBHOOK_URL) {
      const webhookResponse = await fetch(CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "agds-web-next",
          submittedAt: new Date().toISOString(),
          name,
          phone,
          email,
          project,
          message,
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          { ok: false, message: "Endpoint CRM indisponible." },
          { status: 502 },
        );
      }

      delivered = true;
    } else {
      if (!delivered) {
        await new Promise((resolve) => setTimeout(resolve, 450));
      }
    }

    return NextResponse.json({
      ok: true,
      message: delivered
        ? "Demande transmise au service commercial."
        : "Demande enregistree (mode local).",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Erreur serveur temporaire." },
      { status: 500 },
    );
  }
}
