import type { OwnerLead } from "@/db/schema";

const ADMIN_EMAIL =
  process.env.ADMIN_NOTIFICATION_EMAIL || "sowbassirou532@gmail.com";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://pavalogementsn.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function sendPendingLeadNotification(lead: OwnerLead) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    console.warn(
      "E-mail PAVA non envoyé : RESEND_API_KEY et RESEND_FROM_EMAIL doivent être configurés dans Vercel."
    );
    return;
  }

  const propertyType = lead.propertyType || "Logement";
  const neighborhood = lead.neighborhood || "Dakar";
  const adminUrl = `${SITE_URL.replace(/\/$/, "")}/admin`;
  const details = [
    ["Type de bien", propertyType],
    ["Quartier", neighborhood],
    ["Propriétaire", lead.fullName],
    ["Téléphone", lead.phone],
    ["E-mail", lead.email || "Non renseigné"],
    ["Mode", lead.serviceMode === "publication" ? "Publication simple" : "Accompagnement PAVA"],
    ["Prix mensuel", lead.pricePerMonth ? `${lead.pricePerMonth.toLocaleString("fr-SN")} FCFA` : "Non renseigné"],
    ["Prix par nuit", lead.pricePerNight ? `${lead.pricePerNight.toLocaleString("fr-SN")} FCFA` : "Non renseigné"],
  ];

  const htmlRows = details
    .map(([label, value]) => `<tr><th style="padding:8px 12px;text-align:left;color:#475569">${escapeHtml(label)}</th><td style="padding:8px 12px">${escapeHtml(value)}</td></tr>`)
    .join("");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [ADMIN_EMAIL],
      subject: `PAVA Logement — nouvelle demande à valider : ${propertyType} à ${neighborhood}`,
      html: `<div style="font-family:Arial,sans-serif;color:#0f172a"><h2 style="color:#006b75">Nouvelle demande de logement</h2><p>Une nouvelle annonce vient d'être soumise et attend ta validation dans PAVA Logement.</p><table style="border-collapse:collapse">${htmlRows}</table><p style="margin:24px 0"><a href="${adminUrl}" style="background:#006b75;color:white;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Ouvrir l'administration et valider</a></p><p style="color:#64748b;font-size:12px">Notification automatique PAVA Logement.</p></div>`,
      text: `Nouvelle demande de logement à valider sur PAVA Logement.\n\n${details.map(([label, value]) => `${label} : ${value}`).join("\n")}\n\nAdministration : ${adminUrl}`,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Resend a répondu ${response.status} : ${errorText}`);
  }
}
