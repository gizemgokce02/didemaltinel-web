"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export default function LanguagePrompt() {
  const { showPrompt, setLocale } = useLanguage();

  if (!showPrompt) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-brown-950/80 px-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-prompt-title"
    >
      <div className="w-full max-w-md border border-brown-300 bg-brown-50 p-8 shadow-2xl shadow-brown-950/30">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-brown-600">
          Sprache wählen / Dil Seçin
        </p>
        <h2
          id="language-prompt-title"
          className="mt-4 text-center font-serif text-2xl font-semibold text-brown-950"
        >
          Didem Altınel
        </h2>
        <p className="mt-2 text-center text-sm text-muted">
          Bitte wählen Sie Ihre bevorzugte Sprache.
          <br />
          Lütfen tercih ettiğiniz dili seçin.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setLocale("de")}
            className="border border-brown-900 bg-brown-900 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-brown-700 hover:shadow-lg"
          >
            Deutsch
          </button>
          <button
            type="button"
            onClick={() => setLocale("tr")}
            className="border border-brown-400 bg-white px-6 py-4 text-sm font-semibold text-brown-900 transition-all duration-300 hover:border-brown-600 hover:bg-brown-100"
          >
            Türkçe
          </button>
        </div>
      </div>
    </div>
  );
}
