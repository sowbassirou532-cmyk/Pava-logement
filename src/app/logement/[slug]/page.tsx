import { db } from "@/db";
import { properties } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar, TopBar, Footer, WhatsAppFloat } from "@/components/site-chrome";
import PropertyGallery from "@/components/property-gallery";
import { CONTACT, WHATSAPP_LINK, formatFCFA, TYPE_LABELS } from "@/lib/site";
import { MapPin, BedDouble, Bath, Ruler, Users, Check, ArrowLeft, MessageCircle, Video } from "lucide-react";
import { issueSignedToken, presignUrl } from "@vercel/blob";

async function getPrivateMediaUrl(url: string | null) {
  if (!url) return null;
  try {
    const sourceUrl = new URL(url);
    if (!sourceUrl.hostname.includes(".blob.vercel-storage.com")) return url;
    const pathname = decodeURIComponent(sourceUrl.pathname).replace(/^\/+/, "");
    const validUntil = Date.now() + 24 * 60 * 60 * 1000;
    const token = await issueSignedToken({ pathname, operations: ["get"], validUntil });
    const result = await presignUrl(token, { pathname, operation: "get", access: "private", validUntil });
    return result.presignedUrl;
  } catch {
    return null;
  }
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const [p] = await db.select().from(properties).where(eq(properties.slug, slug)).limit(1);
    if (!p) return { title: "Logement introuvable — PAVA LOGEMENT" };
    return {
      title: `${p.title} — ${p.neighborhood} | PAVA LOGEMENT Dakar`,
      description: `${p.title} à ${p.neighborhood}, Dakar. ${p.pricePerNight ? formatFCFA(p.pricePerNight) + "/nuit" : ""} ${p.pricePerMonth ? formatFCFA(p.pricePerMonth) + "/mois" : ""}. Charges incluses, réservation WhatsApp.`,
    };
  } catch {
    return { title: "PAVA LOGEMENT Dakar" };
  }
}

export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p] = await db.select().from(properties).where(eq(properties.slug, slug)).limit(1);
  if (!p) notFound();
  const rawImages = (p.images as string[]) || [];
  const images = (await Promise.all(rawImages.map((url) => getPrivateMediaUrl(url)))).filter((url): url is string => Boolean(url));
  const videoUrl = await getPrivateMediaUrl(p.video || null);
  const amenities = (p.amenities as string[]) || [];
  // Masquer les récapitulatifs internes de demande propriétaire présents dans certaines anciennes descriptions.
  const descriptionText = (p.description || "").replace(/[\u00a0]/g, " ");
  // Si la description contient le formulaire interne, ne pas exposer ce texte brut sur la fiche publique.
  const publicDescription = /DEMANDE\s+AJOUT\s+DE\s+LOGEMENT/i.test(descriptionText) ? "" : descriptionText.trim();
  // Certaines anciennes annonces ont un code postal seul comme adresse : ne pas l'afficher comme quartier.
  const displayAddress = p.address && !/^\d{3,}(?:\s*,?\s*Dakar)?$/i.test(p.address.trim())
    ? (/Dakar/i.test(p.address) ? p.address : `${p.address}, Dakar`)
    : `${p.neighborhood}, Dakar`;
  // Évite d'ajouter le quartier une seconde fois si le titre le contient déjà.
  const titleHasNeighborhood = p.title.toLocaleLowerCase().includes(p.neighborhood.toLocaleLowerCase());
  const locationForMessage = titleHasNeighborhood ? p.title : `${p.title} à ${p.neighborhood}`;

  return (
    <div className="min-h-screen bg-[#faf7f1]">
      <TopBar />
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <Link href="/#logements" className="inline-flex items-center gap-2 text-[14px] font-bold text-[#006b75] hover:underline">
          <ArrowLeft size={16} /> Retour aux logements
        </Link>
        <div className="mt-4 overflow-hidden rounded-3xl bg-white border shadow-sm">
          <PropertyGallery images={images} title={p.title} neighborhood={p.neighborhood} typeLabel={TYPE_LABELS[p.type]} />
          {videoUrl ? (
            <section className="border-t bg-slate-950 p-4 sm:p-6">
              <div className="mx-auto max-w-4xl">
                <p className="mb-3 flex items-center gap-2 font-extrabold text-white"><Video size={18} /> Visite vidéo du logement</p>
                <video src={videoUrl} controls preload="metadata" playsInline className="max-h-[560px] w-full rounded-2xl bg-black" />
              </div>
            </section>
          ) : null}
          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 p-6 sm:p-10">
            <div>
              <h1 className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold tracking-tight text-slate-900 leading-tight">{p.title}</h1>
              <p className="mt-2 flex items-center gap-1.5 font-semibold text-slate-500"><MapPin size={16} /> {displayAddress}</p>
              <div className="mt-5 grid grid-cols-4 gap-2 text-center">
                {[
                  { icon: BedDouble, v: p.bedrooms, l: "Chambres" },
                  { icon: Bath, v: p.bathrooms, l: "SDB" },
                  { icon: Ruler, v: p.surfaceM2 ? `${p.surfaceM2} m²` : "—", l: "Surface" },
                  { icon: Users, v: p.maxGuests, l: "Pers." },
                ].map((s, i) => (
                  <div key={i} className="rounded-2xl bg-slate-50 border p-3.5"><s.icon size={19} className="mx-auto text-[#006b75]" /><p className="mt-1 font-extrabold">{s.v}</p><p className="text-[12px] text-slate-500">{s.l}</p></div>
                ))}
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-slate-700">{publicDescription}</p>
              <h2 className="mt-7 font-extrabold text-[18px]">Équipements</h2>
              <div className="mt-3 grid sm:grid-cols-2 gap-2">
                {amenities.map((a, i) => (
                  <span key={i} className="inline-flex items-center gap-2 rounded-xl bg-teal-50 border border-teal-100 px-3.5 py-2.5 text-[14px] font-semibold"><Check size={15} className="text-emerald-600" /> {a}</span>
                ))}
              </div>
              <div className="mt-7 rounded-2xl border bg-amber-50 p-5 text-[14px] text-amber-950">
                <p className="font-extrabold">Avant de réserver</p>
                <p className="mt-2 leading-relaxed">Confirmez la disponibilité, les équipements, les charges et les modalités de paiement avec votre interlocuteur avant tout versement.</p>
              </div>
            </div>
            <div>
              <div className="lg:sticky lg:top-24 rounded-3xl border bg-slate-50/60 p-6">
                {p.pricePerNight ? <p><span className="text-[26px] font-extrabold">{formatFCFA(p.pricePerNight)}</span> <span className="text-slate-500">/ nuit</span></p> : null}
                {p.pricePerMonth ? <p className="mt-1"><span className="text-[26px] font-extrabold text-[#E2681B]">{formatFCFA(p.pricePerMonth)}</span> <span className="text-slate-500">/ mois</span></p> : null}
                {p.serviceMode === "publication" && p.ownerWhatsapp ? (
                  <a href={`https://wa.me/${p.ownerWhatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Bonjour, je vous contacte au sujet de votre annonce PAVA LOGEMENT : ${locationForMessage}. https://pavalogementsn.com/logement/${p.slug}`)}`} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-extrabold text-white hover:brightness-95"><MessageCircle size={18} /> Contacter le propriétaire</a>
                ) : (
                  <a href={WHATSAPP_LINK(`Bonjour PAVA LOGEMENT, je souhaite des informations sur le logement ${locationForMessage}. Disponible ? https://pavalogementsn.com/logement/${p.slug}`)} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-extrabold text-white hover:brightness-95"><MessageCircle size={18} /> Contacter PAVA</a>
                )}
                <p className="mt-3 text-center text-[12px] text-slate-500">Disponibilité et conditions à confirmer avant réservation ou paiement.</p>
                <p className="mt-3 text-center text-[12px] text-slate-400">Réf : {p.slug} · Agence : {CONTACT.address}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
