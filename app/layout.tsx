import type { Metadata } from "next";
import "./globals.css";
import { getClub } from "@/lib/db";

export async function generateMetadata(): Promise<Metadata> {
  const club = getClub();
  return {
    title: {
      default: club.name,
      template: `%s | ${club.name}`,
    },
    description: club.description,
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Lecture de la couleur du club pour l'injecter en CSS variable globale
  const club = getClub();

  return (
    <html lang="fr">
      <head>
        <style>{`:root { --club-color: ${club.primary_color}; }`}</style>
      </head>
      <body className="min-h-screen bg-zinc-950 text-zinc-100 font-dm antialiased">
        {children}
      </body>
    </html>
  );
}
