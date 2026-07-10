import type { Metadata } from "next";
import { archivo, inter } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "32ª Região SP",
  description:
    "Plataforma Administrativa da 32ª Região de São Paulo da Ordem DeMolay. Eventos e calendário regional.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}