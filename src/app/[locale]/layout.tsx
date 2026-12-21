import type { Metadata } from "next";
import { Nunito, Fraunces, Noto_Naskh_Arabic } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, isRtl } from "@/i18n/routing";
import "../globals.css";

const sans = Nunito({ subsets: ["latin"], variable: "--font-sans" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });
const arabe = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-arabe" });

export const metadata: Metadata = {
  title: "Petit Pas",
  manifest: "/manifest.webmanifest",
  icons: { apple: "/images/pwa-192.png" },
  appleWebApp: { capable: true, title: "Petit Pas", statusBarStyle: "default" },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "fr" | "ar")) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} dir={isRtl(locale) ? "rtl" : "ltr"} className={`${sans.variable} ${serif.variable} ${arabe.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
