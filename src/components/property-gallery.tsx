"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

export default function PropertyGallery({ images, title, neighborhood, typeLabel }: {
  images: string[];
  title: string;
  neighborhood: string;
  typeLabel: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const count = images.length;
  const open = (index: number) => count > 0 && setActive(index);
  const move = (step: number) => setActive((current) =>
    current === null ? null : (current + step + count) % count
  );

  if (count === 0) {
    return (
      <section className="flex min-h-[220px] items-center justify-center bg-gradient-to-br from-[#0a3f44] via-[#14545a] to-[#e2681b]/80 p-8 text-center">
        <div className="max-w-md text-white">
          <Images size={34} className="mx-auto mb-3 text-white/70" />
          <p className="font-extrabold">Photos non disponibles</p>\n          <p className="mt-2 text-sm leading-relaxed text-white/80">Contactez-nous pour obtenir plus d’informations sur ce logement.</p>
        </div>
      </section>
    );
  }

  const sideImages = images.slice(1, 5);
  const gridClass = count === 2
    ? "md:grid-cols-[1.55fr_1fr]"
    : "md:grid-cols-[1.55fr_1fr]";

  return (
    <>
      <section className="relative">
        <div className={`grid grid-cols-1 ${gridClass} gap-2 bg-white p-2 sm:p-3`}>
          <button type="button" onClick={() => open(0)} aria-label="Agrandir la photo principale"
            className={`group relative overflow-hidden rounded-2xl bg-slate-100 text-left ${count === 1 ? "h-[280px] sm:h-[420px] md:h-[560px]" : "h-[260px] sm:h-[360px] md:h-[490px]"}`}>
            <img src={images[0]} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
            <span className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-2 text-xs font-extrabold text-slate-800 shadow-sm">{typeLabel} · {neighborhood}</span>
            {count > 1 ? <span className="absolute bottom-4 left-4 rounded-full bg-slate-950/65 px-3 py-2 text-xs font-bold text-white backdrop-blur">Voir toutes les photos</span> : null}
          </button>

          {count > 1 ? (
            <div className={`grid gap-2 ${count === 2 ? "grid-cols-1" : "grid-cols-2"}`}>
              {sideImages.slice(0, count === 2 ? 1 : 4).map((url, i) => {
                const photoIndex = i + 1;
                const isLastPreview = photoIndex === 4 && count > 5;
                return (
                  <button key={url + photoIndex} type="button" onClick={() => open(photoIndex)}
                    className={`group relative h-[125px] sm:h-[174px] md:h-[241px] overflow-hidden rounded-2xl bg-slate-100 ${count === 2 ? "md:h-[490px]" : ""}`}
                    aria-label={`Agrandir la photo ${photoIndex + 1}`}>
                    <img src={url} alt={`${title} ${photoIndex + 1}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
                    {isLastPreview ? <span className="absolute inset-0 flex items-center justify-center bg-slate-950/55 text-sm font-extrabold text-white">+{count - 5} photos</span> : null}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
        {count > 5 ? <button type="button" onClick={() => open(5)} className="absolute bottom-5 right-5 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-slate-900 shadow-lg">Voir les {count} photos</button> : null}
      </section>

      {active !== null ? (
        <div role="dialog" aria-modal="true" aria-label="Galerie photos du logement" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-8">
          <button type="button" onClick={() => setActive(null)} aria-label="Fermer la galerie" className="absolute right-4 top-4 z-10 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"><X size={24} /></button>
          <button type="button" onClick={() => move(-1)} aria-label="Photo précédente" className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"><ChevronLeft size={25} /></button>
          <img src={images[active]} alt={`${title} — photo ${active + 1}`} className="max-h-[85vh] max-w-full rounded-xl object-contain" />
          <button type="button" onClick={() => move(1)} aria-label="Photo suivante" className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"><ChevronRight size={25} /></button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm font-semibold text-white/80">{active + 1} / {count} · {title}</p>
        </div>
      ) : null}
    </>
  );
}
