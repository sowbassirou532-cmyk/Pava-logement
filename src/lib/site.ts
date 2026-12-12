export const CONTACT = {
  brand: "PAVA LOGEMENT",
  tagline: "Se loger à Dakar, sans stress.",
  phones: ["+221 78 293 16 67", "+221 76 358 02 42"],
  whatsapp: "221782931667",
  emails: ["pavalogement@gmail.com"],
  address: "Médina Rue 6 x Angle 17, Dakar — Sénégal",
  hours: "Contactez-nous pour connaître nos disponibilités",
  site: "https://pava-logement-21gy-eight.vercel.app",
  founder: "Bassirou Sow",
};

export const WHATSAPP_LINK = (msg: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;

export function formatFCFA(n: number | null | undefined) {
  if (!n || n === 0) return "—";
  return new Intl.NumberFormat("fr-SN").format(n) + " FCFA";
}

export const TYPE_LABELS: Record<string, string> = {
  appartement: "Appartement",
  studio: "Studio",
  duplex: "Duplex",
  chambre: "Chambre",
  villa: "Villa",
  maison: "Maison",
};

export const STAY_LABELS: Record<string, string> = {
  court: "Court séjour",
  long: "Location mensuelle",
  both: "Courte durée & location mensuelle",
};

export const QUARTIERS = [
  "Almadies",
  "Fann - Point E - Amitié",
  "Grand Yoff",
  "Guédiawaye",
  "Hann Maristes",
  "Keur Massar",
  "Liberté 6",
  "Malika",
  "Mbour",
  "Médina",
  "Mermoz",
  "Ngor",
  "Ouest Foire",
  "Ouakam",
  "Parcelles Assainies",
  "Pikine",
  "Plateau",
  "Rufisque",
  "Sacré-Cœur",
  "Saly",
  "Thiaroye",
  "Wakam",
  "Yeumbeul",
  "Yoff",
].sort((a, b) => a.localeCompare(b, "fr"));

export type PropertyDTO = {
  id: string;
  title: string;
  slug: string;
  type: string;
  stayType: string;
  neighborhood: string;
  address: string | null;
  pricePerNight: number | null;
  pricePerMonth: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  surfaceM2: number | null;
  maxGuests: number | null;
  description: string | null;
  amenities: string[];
  images: string[];
  isAvailable: boolean | null;
  isFeatured: boolean | null;
  serviceMode: string | null;
  ownerWhatsapp: string | null;
  rating: number | null;
  reviewsCount: number | null;
};
