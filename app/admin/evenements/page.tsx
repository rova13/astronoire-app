import { getEvents } from "@/lib/db";
import EventsManager from "./EventsManager";

export default function AdminEvenementsPage() {
  const events = getEvents();

  return (
    <div>
      <h1 className="font-bebas text-5xl mb-2">Événements</h1>
      <p className="text-zinc-500 mb-10">
        Créez, modifiez et supprimez les événements du club.
      </p>

      <EventsManager initialEvents={events} />
    </div>
  );
}
