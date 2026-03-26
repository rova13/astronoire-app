import Link from "next/link";
import { getClub, getNewsSorted, getUpcomingEvents } from "@/lib/db";

// Formatage d'une date en français
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Badge coloré par type d'événement
function EventBadge({ type }: { type: "tournoi" | "entrainement" | "autre" }) {
  const labels: Record<string, string> = {
    tournoi: "Tournoi",
    entrainement: "Entraînement",
    autre: "Événement",
  };
  const colors: Record<string, string> = {
    tournoi: "bg-amber-500/20 text-amber-400",
    entrainement: "bg-blue-500/20 text-blue-400",
    autre: "bg-zinc-700 text-zinc-300",
  };
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors[type]}`}>
      {labels[type]}
    </span>
  );
}

export default function HomePage() {
  const club = getClub();
  const allNews = getNewsSorted();
  const latestNews = allNews[0] ?? null;
  const upcomingEvents = getUpcomingEvents().slice(0, 2);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 md:py-36 px-4">
        {/* Fond décoratif */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 60% 50%, var(--club-color) 0%, transparent 70%)`,
          }}
        />

        <div className="relative max-w-6xl mx-auto">
          <p className="font-dm text-sm font-medium uppercase tracking-widest mb-4" style={{ color: "var(--club-color)" }}>
            {club.city} · Île-de-France
          </p>
          <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl leading-none mb-6">
            {club.name}
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-xl mb-10">
            {club.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-block px-8 py-3 rounded-full font-semibold text-zinc-950 transition-opacity hover:opacity-80"
              style={{ backgroundColor: "var(--club-color)" }}
            >
              Rejoindre le club
            </Link>
            <Link
              href="/evenements"
              className="inline-block px-8 py-3 rounded-full font-semibold text-zinc-100 border border-zinc-700 hover:border-zinc-500 transition-colors"
            >
              Voir les événements
            </Link>
          </div>

          {/* Compteur membres */}
          <div className="mt-16 flex items-baseline gap-2">
            <span className="font-bebas text-5xl" style={{ color: "var(--club-color)" }}>
              {club.members_count}
            </span>
            <span className="text-zinc-500 text-lg">membres actifs</span>
          </div>
        </div>
      </section>

      {/* ── Prochains événements ──────────────────────────────────── */}
      {upcomingEvents.length > 0 && (
        <section className="py-16 px-4 border-t border-zinc-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-bebas text-4xl mb-8">Prochains événements</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-semibold text-lg leading-snug">{event.title}</h3>
                    <EventBadge type={event.type} />
                  </div>
                  <p className="text-zinc-500 text-sm">
                    {formatDate(event.start_date)}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/evenements"
                className="text-sm font-medium hover:text-zinc-100 transition-colors"
                style={{ color: "var(--club-color)" }}
              >
                Tous les événements →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Dernière actualité ───────────────────────────────────── */}
      {latestNews && (
        <section className="py-16 px-4 border-t border-zinc-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-bebas text-4xl mb-8">Dernière actualité</h2>
            <div className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 max-w-2xl">
              <p className="text-zinc-500 text-xs mb-3">
                {formatDate(latestNews.published_at)}
                {latestNews.auto_generated && (
                  <span className="ml-2 text-zinc-600">· Généré par IA</span>
                )}
              </p>
              <h3 className="font-bebas text-2xl mb-3">{latestNews.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed line-clamp-4">
                {latestNews.body}
              </p>
              <div className="mt-5">
                <Link
                  href="/actualites"
                  className="text-sm font-medium hover:text-zinc-100 transition-colors"
                  style={{ color: "var(--club-color)" }}
                >
                  Toutes les actualités →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
