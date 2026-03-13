import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Myriam Amarir | Ostéopathe D.O. - Creil & domicile 95/92",
  description:
    "Myriam Amarir, ostéopathe D.O. à Creil et à domicile (secteur 95/92). Spécialisée en drainage lymphatique, ostéopathie femme enceinte, pédiatrique et du sport. Prenez rendez-vous en ligne.",
  keywords: [
    "ostéopathe",
    "Creil",
    "ostéopathe à domicile",
    "Val-d'Oise",
    "Hauts-de-Seine",
    "drainage lymphatique",
    "ostéopathie femme enceinte",
    "ostéopathie pédiatrique",
    "ostéopathie sport",
    "Myriam Amarir",
  ],
  openGraph: {
    title: "Myriam Amarir | Ostéopathe D.O.",
    description:
      "Ostéopathe D.O. spécialisée en drainage lymphatique, pédiatrie, femme enceinte et sport. Prenez rendez-vous en ligne.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${inter.variable} ${lora.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
