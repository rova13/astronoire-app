import { getClub, getNewsSorted, getUpcomingEvents, getContacts } from "@/lib/db";

function KPICard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
      <p className="text-zinc-500 text-sm mb-2">{label}</p>
      <p
        className="font-bebas text-4xl"
        style={{ color: "var(--club-color)" }}
      >
        {value}
      </p>
      {sub && <p className="text-zinc-600 text-xs mt-1">{sub}</p>}
    </div>
  );
}

export default function AdminDashboard() {
  const club = getClub();
  const news = getNewsSorted();
  const upcomingEvents = getUpcomingEvents();
  const contacts = getContacts();

  return (
    <div>
      <h1 className="font-bebas text-5xl mb-2">Tableau de bord</h1>
      <p className="text-zinc-500 mb-10">
        Bienvenue dans l&apos;espace admin du {club.name}.
      </p>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <KPICard
          label="Membres"
          value={club.members_count}
          sub="adhérents actifs"
        />
        <KPICard
          label="Actualités publiées"
          value={news.length}
          sub={`dont ${news.filter((n) => n.auto_generated).length} générées IA`}
        />
        <KPICard
          label="Prochains événements"
          value={upcomingEvents.length}
          sub={
            upcomingEvents[0]
              ? `Prochain : ${new Date(upcomingEvents[0].start_date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}`
              : "Aucun à venir"
          }
        />
        <KPICard
          label="Demandes de contact"
          value={contacts.length}
          sub="messages reçus"
        />
      </div>

      {/* Prochains événements */}
      {upcomingEvents.length > 0 && (
        <section className="mb-10">
          <h2 className="font-bebas text-2xl mb-4">Prochains événements</h2>
          <div className="space-y-2">
            {upcomingEvents.slice(0, 5).map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900 border border-zinc-800"
              >
                <div className="flex-1">
                  <p className="font-medium text-sm">{event.title}</p>
                  <p className="text-zinc-500 text-xs mt-0.5">
                    {new Date(event.start_date).toLocaleDateString("fr-FR", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                    })}
                  </p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 capitalize">
                  {event.type}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Dernières actualités */}
      {news.length > 0 && (
        <section>
          <h2 className="font-bebas text-2xl mb-4">Dernières actualités</h2>
          <div className="space-y-2">
            {news.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900 border border-zinc-800"
              >
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.title}</p>
                  <p className="text-zinc-500 text-xs mt-0.5">
                    {new Date(item.published_at).toLocaleDateString("fr-FR")}
                  </p>
                </div>
                {item.auto_generated && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-500">
                    IA
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
