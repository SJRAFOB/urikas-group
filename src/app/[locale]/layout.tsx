import { hasLocale } from "next-intl";
import { Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/locales";
import "../globals.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locales, locale)) notFound();

  return (
    <html lang={locale} className={montserrat.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
