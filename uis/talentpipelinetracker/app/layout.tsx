import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talent Pipeline | Brasaland",
  description: "Gestión de candidaturas de Brasaland People & Talent.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="es" className="min-h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
