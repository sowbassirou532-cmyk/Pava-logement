"use client";

import { WHATSAPP_LINK } from "@/lib/site";
import { BadgeCheck, ShieldCheck, Search, MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden bg-[#062e32]">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
          alt="Illustration d’un intérieur résidentiel"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062e32]/65 via-[#062e32]/80 to-[#062e32]" />
        <div className="absolute -top-24 -right-24 h-[380px] w-[380px] rounded-full bg-[#E2681B]/20 blur-[90px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12px] font-bold text-white backdrop-blur sm:text-[13px]">
            <BadgeCheck size={15} className="text-emerald-300" />
            Logements proposés sur PAVA
          </span>

          <h1 className="mt-4 text-[clamp(2rem,5.2vw,3.6rem)] font-extrabold leading-[1.06] tracking-tight text-white">
            Trouvez votre logement à Dakar,{" "}
            <span className="bg-gradient-to-r from-[#E9B44C] to-[#E2681B] bg-clip-text text-transparent">
              simplement.
            </span>
          </h1>

          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-teal-50/85 sm:mt-4 sm:text-[17px]">
            Chambres, studios, appartements, villas et maisons, pour{" "}
            <strong className="text-white">court séjour</strong> comme pour{" "}
            <strong className="text-white">longue durée</strong>. Utilisez nos filtres
            pour choisir le type de logement, le quartier, la durée et votre budget.
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[12px] font-semibold text-teal-50/75 sm:text-[13px]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-emerald-300" />
              Informations examinées avant publication
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-emerald-300" />
              Court et long séjour
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#logements"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#E2681B] px-7 py-3.5 text-[14px] font-extrabold text-white shadow-lg transition hover:bg-[#c95713]"
            >
              <Search size={18} />
              Voir les logements
            </a>
            <a
              href={WHATSAPP_LINK("Bonjour, je souhaite des informations sur un logement à Dakar.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-3.5 text-[14px] font-extrabold text-white transition hover:bg-white/20"
            >
              <MessageCircle size={18} />
              Contacter PAVA
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
