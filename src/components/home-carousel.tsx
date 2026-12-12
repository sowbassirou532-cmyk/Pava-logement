"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BedDouble, Bath, MapPin, Ruler, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { formatFCFA, TYPE_LABELS, type PropertyDTO } from "@/lib/site";

export function HomeCarousel({ properties }: { properties: PropertyDTO[] }) {
  const featured = properties.filter((p) => p.isFeatured && p.images?.length);
  const listings = (featured.length ? featured : properties).filter((p) => p.images?.length).slice(0, 2);
  const slides = [
    { type: "brand" as const },
    ...listings.map((property) => ({ type: "property" as const, property })),
  ];
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const go = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length);
  const slide = slides[active];

  return (
    <section aria-label="À la une sur PAVA Logement" className="relative overflow-hidden bg-[#062e32]">
      <div className="relative min-h-[430px] sm:min-h-[500px]">
        {slide.type === "brand" ? (
          <>
            <img src="https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1800" alt="Intérieur chaleureux d’un logement" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#062e32]/95 via-[#062e32]/75 to-[#062e32]/25" />
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#E2681B]/25 blur-[90px]" />
            <div className="relative mx-auto flex min-h-[430px] max-w-7xl items-center px-5 py-12 sm:min-h-[500px] sm:px-8">
              <div key="brand-slide" className="max-w-2xl animate-fade-up">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                  <BadgeCheck size={15} className="text-amber-300" /> PAVA LOGEMENT · DAKAR
                </span>
                <h1 className="mt-5 text-[clamp(2.25rem,5.4vw,4.3rem)] font-extrabold leading-[1.05] tracking-tight text-white">
                  Votre prochain logement à Dakar <span className="bg-gradient-to-r from-[#E9B44C] to-[#E2681B] bg-clip-text text-transparent">commence ici.</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-teal-50/90 sm:text-lg">
                  Chambres, studios, appartements et villas pour vos courts séjours ou votre location mensuelle. Trouvons le lieu qui vous ressemble.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#logements" className="inline-flex items-center gap-2 rounded-xl bg-[#E2681B] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#c95713]">
                    <Search size={17} /> Découvrir les logements
                  </a>
                  <a href="#formulaire-proprietaire" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/20">
                    Vous êtes propriétaire ?
                  </a>
                </div>
              </div>
            </div>
          </>
        ) : (
          <Link href={`/logement/${slide.property.slug}`} key={slide.property.slug} aria-label={`Voir le logement ${slide.property.title}`} className="absolute inset-0 animate-fade-up">
            <img src={slide.property.images[0]} alt={slide.property.title} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#062e32]/95 via-[#062e32]/70 to-[#062e32]/15" />
            <div className="relative mx-auto flex min-h-[430px] max-w-7xl items-center px-5 py-12 sm:min-h-[500px] sm:px-8">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#E2681B] px-4 py-2 text-xs font-extrabold text-white shadow">À LA UNE · PAVA</span>
                <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-teal-50"><MapPin size={16} /> {slide.property.neighborhood}</p>
                <h2 className="mt-2 text-[clamp(2rem,5vw,3.8rem)] font-extrabold leading-tight text-white">{slide.property.title}</h2>
                <p className="mt-3 text-sm font-semibold text-teal-50/90">{TYPE_LABELS[slide.property.type] || slide.property.type}</p>
                <div className="mt-5 flex flex-wrap gap-4 text-sm font-bold text-white">
                  {slide.property.bedrooms != null && <span className="flex items-center gap-1.5"><BedDouble size={17} /> {slide.property.bedrooms} chambre{slide.property.bedrooms > 1 ? "s" : ""}</span>}
                  {slide.property.bathrooms != null && <span className="flex items-center gap-1.5"><Bath size={17} /> {slide.property.bathrooms} salle{slide.property.bathrooms > 1 ? "s" : ""} de bain</span>}
                  {slide.property.surfaceM2 != null && <span className="flex items-center gap-1.5"><Ruler size={17} /> {slide.property.surfaceM2} m²</span>}
                </div>
                <p className="mt-5 text-xl font-extrabold text-[#F4C56B]">
                  {slide.property.pricePerNight ? <>{formatFCFA(slide.property.pricePerNight)} <span className="text-sm font-semibold">/ nuit</span></> : null}
                  {slide.property.pricePerNight && slide.property.pricePerMonth ? <span className="mx-2 text-white/60">·</span> : null}
                  {slide.property.pricePerMonth ? <>{formatFCFA(slide.property.pricePerMonth)} <span className="text-sm font-semibold">/ mois</span></> : null}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#0a3f44] shadow-lg transition group-hover:bg-teal-50">
                  Voir ce logement <ArrowRight size={17} />
                </span>
              </div>
            </div>
          </Link>
        )}
        {slides.length > 1 && (
          <>
            <button type="button" aria-label="Slide précédent" onClick={() => go(-1)} className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur transition hover:bg-black/50 sm:left-6"><ChevronLeft size={21} /></button>
            <button type="button" aria-label="Slide suivant" onClick={() => go(1)} className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur transition hover:bg-black/50 sm:right-6"><ChevronRight size={21} /></button>
            <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {slides.map((_, index) => <button key={index} type="button" aria-label={`Afficher le slide ${index + 1}`} onClick={() => setActive(index)} className={`h-2.5 rounded-full transition-all ${active === index ? "w-8 bg-[#E2681B]" : "w-2.5 bg-white/70 hover:bg-white"}`} />)}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
