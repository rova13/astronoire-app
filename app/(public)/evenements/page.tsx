import { getUpcomingEvents } from "@/lib/db";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Événements",
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

type EventType = "tournoi" | "entrainement" | "autre";

const TYPE_LABELS: Record<EventType, string> = {
  tournoi: "Tournoi",
  entrainement: "Entraînement",
  autre: "Événement",
};

const TYPE_COLORS: Record<EventType, string> = {
  tournoi: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  entrainement: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  autre: "bg-zinc-800 text-zinc-300 border-zinc-700",
};

export default function EvenementsPage() {
  const events = getUpcomingEvents();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-bebas text-6xl mb-4">Événements à venir</h1>
      <p className="text-zinc-500 mb-12">
        Retrouvez tous les prochains événements du club.
      </p>

      {events.length === 0 ? (
        <p className="text-zinc-500">Aucun événement à venir pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {events.map((event) => {
            const type = event.type as EventType;
            return (
              <div
                key={event.id}
                className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col sm:flex-row sm:items-center gap-4"
              >
                {/* Date */}
                <div className="sm:w-36 shrink-0">
                  <p className="text-zinc-300 text-sm font-medium">
                    {formatDate(event.start_date)}
                  </p>
                  <p className="text-zinc-600 text-xs mt-0.5">
                    {formatTime(event.start_date)} – {formatTime(event.end_date)}
                  </p>
                </div>

                {/* Divider */}
                <div className="hidden sm:block w-px h-12 bg-zinc-800" />

                {/* Titre + badge */}
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3">
                  <h2 className="font-semibold text-lg flex-1">{event.title}</h2>
                  <span
                    className={`self-start sm:self-auto text-xs font-semibold px-3 py-1 rounded-full border ${TYPE_COLORS[type]}`}
                  >
                    {TYPE_LABELS[type]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
