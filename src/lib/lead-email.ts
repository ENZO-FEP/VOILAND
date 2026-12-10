import "server-only";

import { siteConfig } from "@/config/site";

import { leadProductLabels, type LeadRequest } from "./lead-schema";
import { describeSource } from "./source";

/**
 * Notification e-mail de chaque demande, via l'API Resend (https://resend.com).
 *
 * Variables (secrets du Worker Cloudflare, jamais NEXT_PUBLIC_) :
 *  - RESEND_API_KEY  : clé API Resend (commence par « re_ »). Active l'envoi.
 *  - LEAD_EMAIL_TO   : destinataire (défaut : e-mail de contact du cabinet).
 *  - LEAD_EMAIL_FROM : expéditeur (défaut : adresse de test Resend, qui ne peut
 *                      écrire qu'à l'adresse du compte Resend). À remplacer par
 *                      une adresse du domaine une fois celui-ci vérifié.
 */

const RESEND_API = "https://api.resend.com/emails";

function apiKey() {
  const v = process.env.RESEND_API_KEY?.trim();
  return v && v.startsWith("re_") ? v : undefined;
}

export function isLeadEmailEnabled() {
  return Boolean(apiKey());
}

type Ctx = { reference: string; receivedAt: Date };

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(d: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Europe/Paris",
  }).format(d);
}

export function buildLeadEmail(lead: LeadRequest, ctx: Ctx) {
  const product = leadProductLabels[lead.product];
  const c = lead.contact;
  const name = `${c.firstName} ${c.lastName}`.trim();
  const source = describeSource(lead.tracking);
  const subject = `Nouvelle demande ${product} — ${name}`;

  const rows: [string, string][] = [
    ["Nom", name],
    ["Téléphone", c.phone],
    ["E-mail", c.email],
    ["Rappel souhaité", c.callbackSlot],
    ...(lead.objective ? ([["Objectif", lead.objective]] as [string, string][]) : []),
  ];
  const diag: [string, string][] = lead.diagnostic.map((d) => [d.label, d.value]);
  if (lead.message) diag.push(["Message", lead.message]);
  const meta: [string, string][] = [
    ["Référence", ctx.reference],
    ["Reçue le", formatDate(ctx.receivedAt)],
    ["Source", source],
    ["Page", lead.tracking.pageUri ?? "—"],
    ["Accepte les communications", lead.consents.marketing ? "Oui" : "Non"],
  ];

  const table = (items: [string, string][]) =>
    `<table style="border-collapse:collapse;width:100%;font-size:14px">${items
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px 6px 0;color:#5b6478;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;color:#0b1a33">${esc(v).replace(/\n/g, "<br/>")}</td></tr>`,
      )
      .join("")}</table>`;

  const telHref = c.phone.replace(/[^\d+]/g, "");
  const html = `<!doctype html><html lang="fr"><body style="margin:0;background:#f8f5f0;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:24px">
  <h1 style="font-size:20px;color:#0b1a33;margin:0 0 4px">${esc(product)}</h1>
  <p style="margin:0 0 20px;color:#5b6478">Nouvelle demande reçue sur le site ${esc(siteConfig.name)}</p>
  <div style="background:#fff;border-radius:12px;padding:16px 20px;margin-bottom:16px">
    ${table(rows)}
    <p style="margin:16px 0 0">
      <a href="tel:${esc(telHref)}" style="display:inline-block;background:#0b1a33;color:#fff;text-decoration:none;padding:10px 16px;border-radius:999px;margin-right:8px">Appeler</a>
      <a href="mailto:${esc(c.email)}" style="display:inline-block;background:#e9e4dc;color:#0b1a33;text-decoration:none;padding:10px 16px;border-radius:999px">Répondre par e-mail</a>
    </p>
  </div>
  ${
    diag.length
      ? `<div style="background:#fff;border-radius:12px;padding:16px 20px;margin-bottom:16px"><h2 style="font-size:15px;color:#0b1a33;margin:0 0 8px">Réponses au diagnostic</h2>${table(diag)}</div>`
      : ""
  }
  <div style="background:#fff;border-radius:12px;padding:16px 20px">${table(meta)}</div>
  <p style="font-size:12px;color:#8a90a0;margin-top:16px">Résultats de simulateurs indicatifs, saisis par le prospect. Répondre à cet e-mail écrit directement au prospect.</p>
</div></body></html>`;

  const text = [
    `${product} — nouvelle demande`,
    "",
    ...rows.map(([k, v]) => `${k} : ${v}`),
    "",
    ...(diag.length ? ["Réponses au diagnostic :", ...diag.map(([k, v]) => `• ${k} : ${v}`), ""] : []),
    ...meta.map(([k, v]) => `${k} : ${v}`),
  ].join("\n");

  return { subject, html, text };
}

export async function sendLeadEmail(lead: LeadRequest, ctx: Ctx) {
  const key = apiKey();
  if (!key) throw new Error("RESEND_API_KEY absente");
  const to = process.env.LEAD_EMAIL_TO?.trim() || siteConfig.contact.email;
  if (!to) throw new Error("Aucun destinataire (LEAD_EMAIL_TO)");
  const from =
    process.env.LEAD_EMAIL_FROM?.trim() || `Site ${siteConfig.shortName} <onboarding@resend.dev>`;

  const { subject, html, text } = buildLeadEmail(lead, ctx);
  const res = await fetch(RESEND_API, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      // Évite un double envoi si la requête est rejouée.
      "Idempotency-Key": ctx.reference,
    },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: lead.contact.email,
      subject,
      html,
      text,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Resend: HTTP ${res.status} ${body.slice(0, 300)}`);
  }
}
