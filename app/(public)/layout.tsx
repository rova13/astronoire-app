import Link from "next/link";
import { getClub } from "@/lib/db";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const club = getClub();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Barre de navigation */}
      <header className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur border-b border-zinc-800">
        <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-bebas text-2xl tracking-wider hover:text-club transition-colors"
            style={{ color: "var(--club-color)" }}
          >
            {club.name}
          </Link>

          <ul className="flex items-center gap-6 text-sm font-medium">
            <li>
              <Link
                href="/actualites"
                className="text-zinc-400 hover:text-zinc-100 transition-colors"
              >
                Actualités
              </Link>
            </li>
            <li>
              <Link
                href="/evenements"
                className="text-zinc-400 hover:text-zinc-100 transition-colors"
              >
                Événements
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="px-4 py-2 rounded-full text-zinc-950 font-semibold text-sm transition-opacity hover:opacity-80"
                style={{ backgroundColor: "var(--club-color)" }}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* Contenu principal */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
          <p>
            &copy; {new Date().getFullYear()} {club.name} · {club.city}, Île-de-France
          </p>
          <Link
            href="/admin"
            className="hover:text-zinc-300 transition-colors"
          >
            Espace dirigeant
          </Link>
        </div>
      </footer>
    </div>
  );
}
