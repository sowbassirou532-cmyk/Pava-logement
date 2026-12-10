"use client";

import { CONTACT, WHATSAPP_LINK } from "@/lib/site";
import {
  Search,
  Building2,
  ShieldCheck,
  Phone,
  BadgeCheck,
} from "lucide-react";

function setNativeSelectValue(
  select: HTMLSelectElement,
  value: string
) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLSelectElement.prototype,
    "value"
  )?.set;

  if (setter) {
    setter.call(select, value);
  } else {
    select.value = value;
  }

  select.dispatchEvent(
    new Event("change", {
      bubbles: true,
    })
  );
}

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-[#062e32]"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
          alt="Illustration d’un intérieur résidentiel"
          className="h-full w-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#062e32]/60 via-[#062e32]/72 to-[#062e32]" />

        <div className="absolute -top-24 -right-24 h-[380px] w-[380px] rounded-full bg-[#E2681B]/25 blur-[90px]" />

        <div className="absolute top-40 -left-24 h-[300px] w-[300px] rounded-full bg-teal-400/20 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pb-14 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-fade-up">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[13px] font-bold text-white backdrop-blur">
                <BadgeCheck
                  size={15}
                  className="text-emerald-300"
                />
                Logements proposés sur PAVA
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[13px] font-bold text-white backdrop-blur">
                <ShieldCheck
                  size={14}
                  className="text-emerald-300"
                />
                Demandes vérifiées avant publication
              </span>
            </div>

            <h1 className="mt-5 text-[clamp(2.1rem,5.2vw,3.9rem)] font-extrabold leading-[1.05] tracking-tight text-white">
              Trouvez votre logement à Dakar,{" "}
              <span className="bg-gradient-to-r from-[#E9B44C] to-[#E2681B] bg-clip-text text-transparent">
                simplement.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-teal-50/85 sm:text-[17px]">
              Chambres, studios, appartements, villas et
              maisons, pour{" "}
              <strong className="text-white">
                court séjour
              </strong>{" "}
              comme pour{" "}
              <strong className="text-white">
                longue durée
              </strong>
              . Recherchez selon votre quartier,
              votre durée de séjour et votre budget.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-teal-50/80">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  size={15}
                  className="text-emerald-300"
                />
                Informations vérifiées avant publication
              </span>

              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  size={15}
                  className="text-emerald-300"
                />
                Contact direct avec PAVA
              </span>

              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  size={15}
                  className="text-emerald-300"
                />
                Photos du logement
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={applyCatalogFilters}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#E2681B] px-7 py-3.5 font-extrabold text-white shadow-[0_14px_35px_rgba(226,104,27,0.4)] transition hover:-translate-y-0.5 hover:bg-[#c85a15]"
              >
                <Search size={18} />
                Voir les logements
              </button>

              <a
                href={WHATSAPP_LINK(
                  whatsappMessage
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 font-extrabold text-[#0a3f44] transition hover:-translate-y-0.5 hover:bg-teal-50"
              >
                <Phone size={18} />
                Nous contacter
              </a>
            </div>

            <p className="mt-4 text-[13px] text-teal-50/60">
              {CONTACT.address} ·{" "}
              {CONTACT.phones.join(" / ")} ·{" "}
              {CONTACT.hours}
            </p>

            <p className="mt-2 text-[11px] text-teal-50/45">
              Image d’illustration.
            </p>
          </div>

          <div
            className="animate-fade-up relative overflow-hidden rounded-[26px] bg-white p-7 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-8"
            style={{ animationDelay: "0.15s" }}
          >
            <div className="absolute -right-8 -top-8 text-[#006b75]/10">
              <Building2 size={150} />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-[12px] font-bold text-[#b34a0e]">
              Propriétaires · Dakar
            </span>

            <h3 className="relative mt-5 text-[25px] font-extrabold leading-tight tracking-tight text-[#0a3f44]">
              Votre logement peut trouver son prochain locataire avec PAVA.
            </h3>

            <p className="relative mt-3 text-[15px] leading-relaxed text-slate-600">
              Vous avez une chambre, un studio, un appartement ou une villa à proposer ?
              Présentez-nous votre bien. Nous examinons les informations et les photos
              avant toute publication sur la plateforme.
            </p>

            <ul className="relative mt-5 space-y-2.5 text-[14px] font-semibold text-slate-700">
              <li className="flex items-start gap-2">
                <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#006b75]" />
                Vérification avant publication
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#006b75]" />
                Court ou long séjour
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#006b75]" />
                Demande simple, sans engagement
              </li>
            </ul>

            <a
              href="#gestion"
              className="relative mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0a3f44] px-5 py-3.5 font-extrabold text-white transition hover:bg-[#006b75]"
            >
              Proposer mon logement
              <Building2 size={18} />
            </a>

            <p className="relative mt-3 text-center text-[12px] text-slate-400">
              PAVA vous contacte après examen de votre demande.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title:
                "Des logements pour différents besoins",
              text:
                "Chambre, studio, appartement, villa ou maison.",
            },
            {
              title: "Court ou long séjour",
              text:
                "Choisissez la durée qui correspond à votre recherche.",
            },
            {
              title: "Une mise en relation simple",
              text:
                "Consultez les logements puis contactez PAVA.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-4 backdrop-blur"
            >
              <p className="text-[15px] font-extrabold text-white">
                {item.title}
              </p>

              <p className="mt-1 text-[13px] leading-relaxed text-teal-50/70">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-black/20 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-6 py-3.5 text-[13px] font-semibold text-teal-50/75">
          <span>✓ Photos du logement</span>
          <span>✓ Informations vérifiées</span>
          <span>✓ Court séjour</span>
          <span>✓ Long séjour</span>
          <span>✓ Contact direct PAVA</span>
        </div>
      </div>
    </section>
  );
}
