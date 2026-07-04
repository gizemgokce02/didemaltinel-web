"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { CONTACT_EMAIL_1, CONTACT_EMAIL_2, CONTACT_PHONE, WHATSAPP_URL } from "@/lib/contact";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  if (!t) {
    return <footer className="bg-brown-950 text-white" />;
  }

  return (
    <footer className="bg-brown-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl font-semibold">Didem Altınel</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-brown-400">
              {t.firmSubtitle}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brown-200/80">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brown-400">
              {t.footer.quickLinks}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-brown-200/80">
              <li>
                <a
                  href="#hizmetler"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a
                  href="#hakkimizda"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a
                  href="#neden-biz"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.whyUs}
                </a>
              </li>
              <li>
                <a
                  href="#iletisim"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brown-400">
              {t.footer.contact}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-brown-200/80">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL_1}`}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT_EMAIL_1}
                </a>
                <span> | </span>
                <a
                  href={`mailto:${CONTACT_EMAIL_2}`}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT_EMAIL_2}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-whatsapp"
                >
                  <span className="inline-block h-2 w-2 rounded-full bg-whatsapp" />
                  WhatsApp
                </a>
              </li>
              {t.contact.locations.map((location) => (
                <li key={location}>{location}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brown-800 pt-8 text-xs text-brown-500 sm:flex-row">
          <p>
            © {currentYear} {t.footer.copyright}
          </p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
