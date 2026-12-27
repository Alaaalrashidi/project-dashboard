import type { Metadata } from "next";
import { Alexandria } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { directionOf, getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import "./globals.css";

const alexandria = Alexandria({
  subsets: ["latin", "arabic"],
  variable: "--font-alexandria",
});

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: text.siteName, description: text.intro };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const language = await getLanguage();
  const text = getDictionary(language);

  return (
    <html lang={language} dir={directionOf(language)} className={alexandria.variable}>
      <body>
        <SiteHeader language={language} />
        <main className="container">{children}</main>
        <footer className="container siteFooter">{text.sampleData}</footer>
      </body>
    </html>
  );
}
