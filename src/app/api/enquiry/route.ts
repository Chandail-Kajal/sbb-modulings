/**
 * POST /api/enquiry — receives the Contact and Careers forms and emails them.
 *
 * Same pattern as the Polimatrix /api/rfq route: the browser posts FormData
 * (with an optional attachment and a reCAPTCHA v3 token); this route checks
 * it and sends an email over SMTP. SMTP works with AWS SES (SMTP credentials),
 * Google Workspace, Zoho, or any other mail provider.
 *
 * Configure with environment variables — see `.env.example`.
 * This route needs the site to run as a Node.js server (`next start`),
 * not as a static export.
 */
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { ATTACHMENT, ENQUIRY_TYPES, ENQUIRY_TYPE_VALUES, type EnquiryResponse } from "@/lib/enquiry";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ---------------- helpers ---------------- */

const json = (body: EnquiryResponse, status = 200) => NextResponse.json(body, { status });

const str = (fd: FormData, key: string, max = 2000) => {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{7,20}$/;

/* Simple in-memory rate limit: 5 submissions per IP per 10 minutes. */
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}

async function verifyRecaptcha(token: string, action: string, ip: string) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // reCAPTCHA not configured: rely on honeypot + rate limit
  if (!token) return false;
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean; score?: number; action?: string };
    const minScore = Number(process.env.RECAPTCHA_MIN_SCORE || 0.5);
    return !!data.success && (data.score ?? 0) >= minScore && (!data.action || data.action === action);
  } catch {
    return false;
  }
}

function transporter() {
  const host = process.env.SMTP_HOST;
  if (!host) return null;
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
}

/* ---------------- handler ---------------- */

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";

  if (rateLimited(ip)) {
    return json({ success: false, error: "Too many submissions. Please try again in a few minutes." }, 429);
  }

  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return json({ success: false, error: "Invalid form submission." }, 400);
  }

  // Honeypot: real visitors never see or fill this field.
  if (str(fd, "website_url")) return json({ success: true });

  const formType = str(fd, "formType", 20) === "careers" ? "careers" : "contact";
  const name = str(fd, "name", 120);
  const company = str(fd, "company", 160);
  const email = str(fd, "email", 160);
  const phone = str(fd, "phone", 30);
  const message = str(fd, "message", 5000);
  const enquiryType = str(fd, "enquiryType", 40);
  const position = str(fd, "position", 120);
  const experience = str(fd, "experience", 40);
  const pageUrl = str(fd, "pageUrl", 300);

  if (!name || !email || !phone) {
    return json({ success: false, error: "Please fill in your name, email and phone number." }, 400);
  }
  if (!EMAIL_RE.test(email)) return json({ success: false, error: "Please enter a valid email address." }, 400);
  if (!PHONE_RE.test(phone)) return json({ success: false, error: "Please enter a valid phone number." }, 400);
  if (formType === "contact" && !message) {
    return json({ success: false, error: "Please tell us about your requirement." }, 400);
  }
  if (formType === "contact" && enquiryType && !ENQUIRY_TYPE_VALUES.includes(enquiryType)) {
    return json({ success: false, error: "Please choose an enquiry type." }, 400);
  }

  const action = formType === "careers" ? "careers_submit" : "enquiry_submit";
  if (!(await verifyRecaptcha(str(fd, "recaptchaToken", 4000), action, ip))) {
    return json({ success: false, error: "Spam check failed. Please refresh the page and try again." }, 400);
  }

  // Optional attachment (drawings for enquiries, CV for careers)
  const file = fd.get("attachment");
  const attachments: { filename: string; content: Buffer; contentType?: string }[] = [];
  if (file && typeof file === "object" && "arrayBuffer" in file && file.size > 0) {
    const allowed: readonly string[] = formType === "careers" ? ATTACHMENT.careersExtensions : ATTACHMENT.extensions;
    const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!allowed.includes(ext)) {
      return json({ success: false, error: `Attachment must be one of: ${allowed.join(", ")}` }, 400);
    }
    if (file.size > ATTACHMENT.maxBytes) {
      return json({ success: false, error: "Attachment must be 10 MB or smaller." }, 400);
    }
    attachments.push({
      filename: file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120),
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type || undefined,
    });
  } else if (formType === "careers") {
    return json({ success: false, error: "Please attach your CV (PDF or Word)." }, 400);
  }

  const typeLabel = ENQUIRY_TYPES.find((t) => t.value === enquiryType)?.label || "General enquiry";
  const rows: [string, string][] =
    formType === "careers"
      ? [
          ["Name", name],
          ["Email", email],
          ["Phone", phone],
          ["Position applied for", position || "—"],
          ["Experience", experience || "—"],
          ["Message", message || "—"],
        ]
      : [
          ["Enquiry type", typeLabel],
          ["Name", name],
          ["Company", company || "—"],
          ["Email", email],
          ["Phone", phone],
          ["Message", message],
        ];
  if (pageUrl) rows.push(["Sent from", pageUrl]);

  const subject =
    formType === "careers"
      ? `Job application: ${position || "General"} — ${name}`
      : `Website enquiry: ${typeLabel} — ${company || name}`;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="border:1px solid #ddd;background:#f5f7f8;font-weight:bold;vertical-align:top">${escapeHtml(
          k,
        )}</td><td style="border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>`;

  const to =
    (formType === "careers" ? process.env.CAREERS_TO : undefined) || process.env.CONTACT_TO || site.email;
  const from = process.env.MAIL_FROM || `"${site.name} Website" <no-reply@${new URL(site.url).hostname.replace(/^www\./, "")}>`;

  const tx = transporter();
  if (!tx) {
    if (process.env.ENQUIRY_DRY_RUN === "1") {
      console.info("[enquiry] DRY RUN — email not sent:\n" + subject + "\n" + text);
      return json({ success: true });
    }
    console.error("[enquiry] SMTP_HOST is not set — enquiry could not be emailed:\n" + subject + "\n" + text);
    return json(
      { success: false, error: `Our form is temporarily unavailable. Please email us at ${site.email}.` },
      503,
    );
  }

  try {
    await tx.sendMail({ from, to, replyTo: `"${name.replace(/"/g, "")}" <${email}>`, subject, text, html, attachments });
    return json({ success: true });
  } catch (err) {
    console.error("[enquiry] sendMail failed", err);
    return json(
      { success: false, error: `We couldn't send your message. Please try again or email us at ${site.email}.` },
      502,
    );
  }
}
