import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SHOWROOM, CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactează echipa Aquapiscine — telefon, WhatsApp, email sau vizitează showroom-ul din Domnești, Ilfov.",
};

const CHANNELS = [
  {
    label: "Vânzări",
    value: "0772 286 246",
    href: "tel:+40772286246",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    ),
  },
  {
    label: "Tehnic",
    value: "0762 912 415",
    href: "tel:+40762912415",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    ),
  },
  {
    label: "WhatsApp",
    value: "0772 286 246",
    href: "https://wa.me/40772286246",
    icon: (
      <path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    ),
  },
  {
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="depth-bg min-h-screen">
      {/* HERO */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <p className="font-cta text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50 mb-3">
            Contact
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Hai să vorbim despre piscina ta
          </h1>
          <p className="mt-5 text-white/70 max-w-2xl leading-relaxed">
            Sună-ne direct, scrie-ne pe WhatsApp sau lasă-ne un mesaj —
            îți răspundem în maxim o zi lucrătoare.
          </p>
        </div>
      </section>

      {/* CANALE + FORMULAR */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Canale directe */}
            <div className="lg:col-span-2 space-y-3">
              {CHANNELS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="card-hover flex items-center gap-4 p-5 group"
                >
                  <span className="w-11 h-11 rounded-full border-2 border-primary/30 text-primary-deep flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {c.icon}
                    </svg>
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate">{c.label}</span>
                    <span className="block font-cta text-base font-bold text-ink group-hover:text-primary-deep transition-colors">{c.value}</span>
                  </span>
                </a>
              ))}

              {/* Showroom */}
              <div className="card p-5">
                <div className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-full border-2 border-primary/30 text-primary-deep flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate">Showroom</span>
                    <span className="block mt-0.5 font-cta text-sm font-bold text-ink">{SHOWROOM.adresa}</span>
                    <span className="block mt-1 text-xs text-slate">{CONTACT.program}</span>
                    <a
                      href={SHOWROOM.harta}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-cta text-sm font-semibold text-primary-deep hover:underline"
                    >
                      Deschide în Google Maps →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Formular */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* HARTA */}
      <section className="bg-white pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="card overflow-hidden">
            <iframe
              title="Showroom Aquapiscine — hartă"
              src="https://maps.google.com/maps?q=%C8%98oseaua%20Bucure%C8%99ti-Domne%C8%99ti%2046%2C%20Domne%C8%99ti%2C%20Ilfov&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
