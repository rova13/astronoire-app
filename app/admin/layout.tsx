import Link from "next/link";
import { getClub } from "@/lib/db";
import LogoutButton from "./LogoutButton";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const club = getClub();

  return (
    <div className="min-h-screen flex">
      {/* ── Sidebar ── */}
      <aside className="w-64 shrink-0 bg-zinc-900 border-r border-zinc-800 flex flex-col">
        {/* Logo / nom du club */}
        <div className="p-6 border-b border-zinc-800">
          <Link href="/" className="block">
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Admin</p>
            <p
              className="font-bebas text-2xl"
              style={{ color: "var(--club-color)" }}
            >
              {club.name}
            </p>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            <SidebarLink href="/admin" exact>
              Tableau de bord
            </SidebarLink>
            <SidebarLink href="/admin/actualites">
              Actualités
            </SidebarLink>
            <SidebarLink href="/admin/evenements">
              Événements
            </SidebarLink>
            <SidebarLink href="/admin/parametres">
              Paramètres
            </SidebarLink>
          </ul>
        </nav>

        {/* Déconnexion */}
        <div className="p-4 border-t border-zinc-800">
          <LogoutButton />
        </div>
      </aside>

      {/* ── Contenu ── */}
      <div className="flex-1 overflow-auto">
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}

// Composant lien sidebar (server component, sans usePathname)
function SidebarLink({
  href,
  children,
  exact = false,
}: {
  href: string;
  children: React.ReactNode;
  exact?: boolean;
}) {
  void exact; // La mise en surbrillance active nécessiterait usePathname (client), on simplifie
  return (
    <li>
      <Link
        href={href}
        className="block px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
      >
        {children}
      </Link>
    </li>
  );
}
