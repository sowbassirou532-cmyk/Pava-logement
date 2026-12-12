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

  return (
    <>
      <section className="relative">
        {count > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-[1.55fr_1fr] gap-2 bg-white p-2 sm:p-3">
            <button type="button" onClick={() => open(0)} aria-label="Agrandir la photo principale"
              className="group relative h-[260px] sm:h-[360px] md:h-[490px] overflow-hidden rounded-2xl bg-slate-100 text-left">
              <img src={images[0]} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
              <span className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-2 text-xs font-extrabold text-slate-800 shadow-sm">{typeLabel} · {neighborhood}</span>
              <span className="absolute bottom-4 left-4 rounded-full bg-slate-950/65 px-3 py-2 text-xs font-bold text-white backdrop-blur">Voir les photos en grand</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((index) => (
                <button key={index} type="button" onClick={() => open(index)}
                  className="group relative h-[125px] sm:h-[174px] md:h-[241px] overflow-hidden rounded-2xl bg-slate-100 disabled:cursor-default"
                  disabled={!images[index]} aria-label={images[index] ? `Agrandir la photo ${index + 1}` : "Photo non disponible"}>
                  {images[index] ? <img src={images[index]} alt={`${title} ${index + 1}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" /> : <span className="flex h-full items-center justify-center text-slate-300"><Images size={26} /></span>}
                  {index === 3 && count > 5 ? <span className="absolute inset-0 flex items-center justify-center bg-slate-950/55 text-sm font-extrabold text-white">+{count - 5} photos</span> : null}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex h-[260px] sm:h-[360px] items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold text-slate-400">Photos à venir</div>
        )}
      </section>
      {active !== null && count > 0 ? (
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
