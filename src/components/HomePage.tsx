"use client";

import { useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  CONTACT_EMAIL_1,
  CONTACT_EMAIL_2,
  CONTACT_PHONE,
  WHATSAPP_URL,
} from "@/lib/contact";

const practiceIcons = [
  (
    <svg key="family" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.09 9.09 0 0 0 3.12-.8 9 9 0 0 0-6.44-8.3A9 9 0 0 0 4.8 9.6a9.09 9.09 0 0 0 .8 3.12M12 12v.01M8 20v-4a4 4 0 0 1 8 0v4" />
    </svg>
  ),
  (
    <svg key="inheritance" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
    </svg>
  ),
  (
    <svg key="labor" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .414-.336.75-.75.75h-4.5a.75.75 0 0 1-.75-.75v-4.25m0 0h4.125c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9 9 9 0 0 0-9 9v1.875c0 .621.504 1.125 1.125 1.125H9.75m0 0v4.25" />
    </svg>
  ),
  (
    <svg key="enforcement" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  ),
  (
    <svg key="compensation" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  ),
  (
    <svg key="real-estate" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  (
    <svg key="commercial" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
    </svg>
  ),
  (
    <svg key="contract" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
    </svg>
  ),
  (
    <svg key="criminal" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m0 0 .75 11.25 0 0-3.75-.827-7.5-1.5M3 4.97c1.01.143 2.01.317 3 .52" />
    </svg>
  ),
  (
    <svg key="trademark" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  ),
];

export default function HomePage() {
  const { t } = useLanguage();
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);
  const [formSent, setFormSent] = useState(false);

  if (!t) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-brown-50" />
        <Footer />
      </>
    );
  }

  const titleParts = t.hero.title.split(t.hero.titleHighlight);

  const toggleService = (index: number) => {
    setExpandedService((current) => (current === index ? null : index));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormSent(true);
    window.setTimeout(() => setFormSent(false), 5000);
  };

  return (
    <>
      <Header />

      <main>
        <section className="relative flex min-h-[88vh] items-end overflow-hidden">
          <div className="absolute inset-0 animate-slow-zoom">
            <Image
              src="/office1.jpg"
              alt={t.hero.imageAlt}
              fill
              priority
              className="object-cover object-center sepia-[.35] brightness-[.85]"
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-brown-950/90 via-brown-900/55 to-brown-800/30" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32 lg:px-8 lg:pb-20">
            <ScrollReveal>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-brown-300">
                {t.hero.eyebrow}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={1}>
              <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                {titleParts[0]}
                <span className="text-brown-300 underline decoration-brown-500/60 decoration-2 underline-offset-8">
                  {t.hero.titleHighlight}
                </span>
                {titleParts[1]}
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-brown-100/90">
                {t.hero.description}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={3}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#iletisim"
                  className="inline-flex items-center justify-center bg-white px-8 py-3.5 text-sm font-semibold text-brown-950 transition-all duration-300 hover:bg-brown-100 hover:shadow-lg hover:shadow-brown-950/20"
                >
                  {t.hero.ctaPrimary}
                </a>
                <a
                  href="#hizmetler"
                  className="inline-flex items-center justify-center border border-brown-300/50 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10"
                >
                  {t.hero.ctaSecondary}
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-whatsapp px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-whatsapp-dark hover:shadow-lg"
                >
                  {t.contact.whatsappCta}
                </a>
              </div>
            </ScrollReveal>

            <div className="mt-14 grid grid-cols-2 gap-6 border-t border-brown-400/30 pt-10 sm:grid-cols-4">
              {t.hero.stats.map((stat, index) => (
                <ScrollReveal key={stat.label} delay={(index + 1) as 1 | 2 | 3 | 4 | 5}>
                  <AnimatedCounter
                    value={stat.value}
                    className="font-serif text-3xl font-semibold text-white lg:text-4xl"
                  />
                  <p className="mt-1 text-xs uppercase tracking-wider text-brown-300/80">
                    {stat.label}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section id="hizmetler" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <ScrollReveal>
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown-600">
                  {t.services.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-brown-950 sm:text-4xl">
                  {t.services.title}
                </h2>
                <p className="mt-4 leading-relaxed text-muted">
                  {t.services.description}
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {t.services.areas.map((area, index) => {
                const isExpanded = expandedService === index;
                return (
                  <ScrollReveal key={area.title} delay={(index % 3 + 1) as 1 | 2 | 3}>
                    <article
                      className={`group cursor-pointer border bg-white p-8 transition-all duration-500 ${
                        isExpanded
                          ? "border-brown-500 shadow-xl shadow-brown-900/10"
                          : "border-brown-200 hover:-translate-y-1 hover:border-brown-400 hover:shadow-lg hover:shadow-brown-900/5"
                      }`}
                      onClick={() => toggleService(index)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          toggleService(index);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isExpanded}
                    >
                      <div
                        className={`mb-5 inline-flex border p-3 transition-all duration-500 ${
                          isExpanded
                            ? "border-brown-700 bg-brown-800 text-brown-100"
                            : "border-brown-200 bg-brown-50 text-brown-700 group-hover:bg-brown-800 group-hover:text-white"
                        }`}
                      >
                        {practiceIcons[index]}
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-brown-950">
                        {area.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed text-muted transition-all duration-500 ${
                          isExpanded ? "" : "line-clamp-2"
                        }`}
                      >
                        {area.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brown-600 transition-colors group-hover:text-brown-800">
                        {isExpanded ? t.services.showLess : t.services.learnMore}
                        <svg
                          className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                        </svg>
                      </span>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="hakkimizda" className="bg-brown-100 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <ScrollReveal>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown-600">
                    {t.about.eyebrow}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-brown-950 sm:text-4xl">
                    {t.about.title}
                  </h2>
                  <div className="mt-6 space-y-4 leading-relaxed text-muted">
                    {t.about.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={2}>
                <div className="group relative transition-transform duration-500 hover:-translate-y-2">
                  <div className="aspect-[4/5] overflow-hidden border border-brown-300 bg-brown-900 shadow-xl shadow-brown-950/20 transition-shadow duration-500 group-hover:shadow-2xl">
                    <div className="flex h-full flex-col items-center justify-center p-10 text-center">
                      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-brown-400 bg-brown-800 transition-transform duration-500 group-hover:scale-110">
                        <span className="font-serif text-3xl font-semibold text-brown-200">
                          DA
                        </span>
                      </div>
                      <p className="font-serif text-2xl font-semibold text-white">
                        {t.about.attorneyName}
                      </p>
                      <p className="mt-2 text-sm text-brown-300">
                        {t.about.attorneyRole}
                      </p>
                      <div className="mt-8 h-px w-16 bg-brown-500/50" />
                      <p className="mt-8 max-w-xs text-sm leading-relaxed text-brown-400">
                        {t.about.attorneyBar}
                      </p>
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full border border-brown-400/40 transition-transform duration-500 group-hover:-bottom-5 group-hover:-right-5" />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section id="neden-biz" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <ScrollReveal>
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown-600">
                  {t.whyUs.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-brown-950 sm:text-4xl">
                  {t.whyUs.title}
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.whyUs.values.map((item, index) => (
                <ScrollReveal key={item.title} delay={(index + 1) as 1 | 2 | 3 | 4}>
                  <div
                    className={`cursor-default rounded-sm border p-6 text-center transition-all duration-500 ${
                      hoveredValue === index
                        ? "scale-105 border-brown-500 bg-brown-50 shadow-lg shadow-brown-900/10"
                        : "border-transparent bg-transparent hover:border-brown-200"
                    }`}
                    onMouseEnter={() => setHoveredValue(index)}
                    onMouseLeave={() => setHoveredValue(null)}
                  >
                    <div
                      className={`mx-auto mb-5 flex h-12 w-12 items-center justify-center font-serif text-lg font-semibold transition-all duration-500 ${
                        hoveredValue === index
                          ? "bg-brown-800 text-brown-100"
                          : "bg-brown-200 text-brown-800"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-brown-950">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section id="medya" className="bg-brown-50 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <ScrollReveal>
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown-600">
                  {t.media.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-brown-950 sm:text-4xl">
                  {t.media.title}
                </h2>
                <p className="mt-4 leading-relaxed text-muted">
                  {t.media.description}
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-14">
              <ScrollReveal delay={1}>
                <h3 className="font-serif text-2xl font-semibold text-brown-950 mb-6">
                  {t.media.tvInterviews.title}
                </h3>
              </ScrollReveal>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {t.media.tvInterviews.items.map((item, index) => (
                  <ScrollReveal key={item.title} delay={(index + 1) as 1 | 2 | 3}>
                    <a
                      href={item.link}
                      className="group block overflow-hidden border border-brown-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brown-500 hover:shadow-lg"
                    >
                      <div className="aspect-video bg-brown-100 relative">
                        <Image
                          src={item.thumbnail}
                          alt={item.title}
                          fill
                          className="object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const fallback = target.parentElement?.querySelector('svg');
                            if (fallback) fallback.style.display = 'block';
                          }}
                        />
                        <svg className="absolute inset-0 m-auto h-12 w-12 text-brown-400 group-hover:text-brown-600 transition-colors hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                        </svg>
                      </div>
                      <div className="p-6">
                        <h4 className="font-serif text-lg font-semibold text-brown-950 group-hover:text-brown-700 transition-colors">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </a>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <div className="mt-16">
              <ScrollReveal delay={1}>
                <h3 className="font-serif text-2xl font-semibold text-brown-950 mb-6">
                  {t.media.articles.title}
                </h3>
              </ScrollReveal>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {t.media.articles.items.map((item, index) => (
                  <ScrollReveal key={item.title} delay={(index + 1) as 1 | 2 | 3 | 4}>
                    <a
                      href={item.link}
                      className="group block border border-brown-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brown-500 hover:shadow-lg"
                    >
                      <h4 className="font-serif text-lg font-semibold text-brown-950 group-hover:text-brown-700 transition-colors">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brown-600 group-hover:text-brown-800 transition-colors">
                        {t.services.learnMore}
                        <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </a>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="iletisim" className="bg-brown-950 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <ScrollReveal>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown-400">
                    {t.contact.eyebrow}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
                    {t.contact.title}
                  </h2>
                  <p className="mt-4 max-w-md leading-relaxed text-brown-200/80">
                    {t.contact.description}
                  </p>

                  <ul className="mt-10 space-y-4 text-brown-100/90">
                    <li className="flex items-start gap-3">
                      <svg className="mt-0.5 h-5 w-5 shrink-0 text-brown-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                      </svg>
                      <a href={`mailto:${CONTACT_EMAIL_1}`} className="transition-colors hover:text-white">
                        {CONTACT_EMAIL_1}
                      </a>
                      <a href={`mailto:${CONTACT_EMAIL_2}`} className="transition-colors hover:text-white">
                        {CONTACT_EMAIL_2}
                      </a>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="mt-0.5 h-5 w-5 shrink-0 text-brown-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                      </svg>
                      <a
                        href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                        className="transition-colors hover:text-white"
                      >
                        {CONTACT_PHONE}
                      </a>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-whatsapp"
                      >
                        {CONTACT_PHONE} · WhatsApp
                      </a>
                    </li>
                    {t.contact.locations.map((location) => (
                      <li key={location} className="flex items-start gap-3">
                        <svg className="mt-0.5 h-5 w-5 shrink-0 text-brown-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                        </svg>
                        {location}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={2}>
                <form
                  onSubmit={handleSubmit}
                  className="border border-brown-700 bg-brown-50 p-8 transition-shadow duration-500 hover:shadow-2xl hover:shadow-brown-950/20"
                >
                  <h3 className="font-serif text-xl font-semibold text-brown-950">
                    {t.contact.formTitle}
                  </h3>

                  {formSent && (
                    <p className="mt-4 border border-brown-400 bg-brown-100 px-4 py-3 text-sm text-brown-800">
                      {t.contact.formSuccess}
                    </p>
                  )}

                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-brown-900">
                        {t.contact.name}
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder={t.contact.namePlaceholder}
                        className="mt-1.5 w-full border border-brown-300 bg-white px-4 py-2.5 text-sm outline-none transition-all duration-300 focus:border-brown-600 focus:ring-2 focus:ring-brown-400/30"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-brown-900">
                        {t.contact.email}
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder={t.contact.emailPlaceholder}
                        className="mt-1.5 w-full border border-brown-300 bg-white px-4 py-2.5 text-sm outline-none transition-all duration-300 focus:border-brown-600 focus:ring-2 focus:ring-brown-400/30"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-brown-900">
                        {t.contact.subject}
                      </label>
                      <select
                        id="subject"
                        className="mt-1.5 w-full border border-brown-300 bg-white px-4 py-2.5 text-sm outline-none transition-all duration-300 focus:border-brown-600 focus:ring-2 focus:ring-brown-400/30"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          {t.contact.subjectPlaceholder}
                        </option>
                        {t.services.areas.map((area) => (
                          <option key={area.title} value={area.title}>
                            {area.title}
                          </option>
                        ))}
                        <option value="other">{t.contact.other}</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-brown-900">
                        {t.contact.message}
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder={t.contact.messagePlaceholder}
                        className="mt-1.5 w-full resize-none border border-brown-300 bg-white px-4 py-2.5 text-sm outline-none transition-all duration-300 focus:border-brown-600 focus:ring-2 focus:ring-brown-400/30"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-brown-900 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brown-700 hover:shadow-lg"
                    >
                      {t.contact.submit}
                    </button>
                    <p className="text-center text-xs text-muted">{t.contact.formNote}</p>
                  </div>
                </form>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
