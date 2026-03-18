import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PowerFit Gym | Transformá tu cuerpo, transformá tu vida",
  description: "Gimnasio premium en Palermo con equipamiento de última generación, entrenadores certificados y acceso 24/7. Primer mes gratis.",
  keywords: ["gimnasio", "fitness", "musculación", "crossfit", "Palermo", "Buenos Aires", "entrenamiento"],
  authors: [{ name: "PowerFit" }],
  openGraph: {
    title: "PowerFit Gym | Transformá tu cuerpo, transformá tu vida",
    description: "Gimnasio premium en Palermo con equipamiento de última generación.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
