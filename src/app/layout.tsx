import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import LanguagePrompt from "@/components/LanguagePrompt";
import WhatsAppButton from "@/components/WhatsAppButton";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Didem Altınel | Rechtsanwaltskanzlei & Hukuk Bürosu",
  description:
    "Didem Altınel — professionelle Rechtsberatung in Deutschland und der Türkei. Professional legal counsel in Germany and Turkey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <LanguagePrompt />
          {children}
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
