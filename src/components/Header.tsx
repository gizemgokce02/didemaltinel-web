"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Locale } from "@/lib/i18n/translations";

const navAnchors = [
  { href: "#hizmetler", id: "hizmetler", key: "services" as const },
  { href: "#hakkimizda", id: "hakkimizda", key: "about" as const },
  { href: "#neden-biz", id: "neden-biz", key: "whyUs" as const },
  { href: "#medya", id: "medya", key: "media" as const },
  { href: "#iletisim", id: "iletisim", key: "contact" as const },
];

function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  if (!locale) return null;

  const options: { code: Locale; label: string }[] = [
    { code: "tr", label: "TR" },
    { code: "de", label: "DE" },
  ];

  return (
    <div className="flex items-center gap-1 border border-brown-300 bg-brown-50">
      {options.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={`px-2.5 py-1 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
            locale === code
              ? "bg-brown-800 text-white"
              : "text-muted hover:bg-brown-200 hover:text-brown-900"
          }`}
          aria-current={locale === code ? "true" : undefined}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function NavLink({
  href,
  id,
  label,
  active,
  onClick,
}: {
  href: string;
  id: string;
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`relative text-sm font-medium transition-colors duration-300 ${
        active ? "text-brown-900" : "text-brown-700 hover:text-brown-900"
      }`}
      aria-current={active ? "page" : undefined}
      data-section={id}
    >
      {label}
      <span
        className={`absolute -bottom-1 left-0 h-0.5 bg-brown-500 transition-all duration-300 ${
          active ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />
    </a>
  );
}

export default function Header() {
  const { t, locale } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    navAnchors.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3, rootMargin: "-80px 0px -45% 0px" },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [locale]);

  if (!t || !locale) {
    return (
      <header className="sticky top-0 z-50 border-b border-brown-200 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto h-[72px] max-w-6xl px-6 lg:px-8" />
      </header>
    );
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-brown-300 bg-background/95 shadow-md shadow-brown-950/5 backdrop-blur-md"
          : "border-b border-brown-200/60 bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="group flex flex-col">
          <span className="font-serif text-xl font-semibold tracking-wide text-brown-950 transition-colors group-hover:text-brown-600 lg:text-2xl">
            Didem Altınel
          </span>
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.25em] text-muted">
            {t.firmSubtitle}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navAnchors.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              id={link.id}
              label={t.nav[link.key]}
              active={activeSection === link.id}
            />
          ))}
          <LanguageSwitcher />
          <a
            href="#iletisim"
            className="bg-brown-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brown-700 hover:shadow-lg hover:shadow-brown-900/20"
          >
            {t.nav.bookAppointment}
          </a>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="flex flex-col gap-1.5"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className={`block h-0.5 w-6 bg-brown-900 transition-transform duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-brown-900 transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-brown-900 transition-transform duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      <nav
        className={`overflow-hidden border-t border-brown-200 bg-background transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4 px-6 py-4">
          {navAnchors.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`block text-base font-medium transition-colors ${
                  activeSection === link.id
                    ? "text-brown-900"
                    : "text-brown-700 hover:text-brown-900"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {t.nav[link.key]}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#iletisim"
              className="inline-block bg-brown-900 px-5 py-2.5 text-sm font-semibold text-white"
              onClick={() => setMenuOpen(false)}
            >
              {t.nav.bookAppointment}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
