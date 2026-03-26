"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Event } from "@/lib/db";

interface Props {
  initialEvents: Event[];
}

type EventType = "tournoi" | "entrainement" | "autre";

const TYPE_OPTIONS: { value: EventType; label: string }[] = [
  { value: "tournoi", label: "Tournoi" },
  { value: "entrainement", label: "Entraînement" },
  { value: "autre", label: "Autre" },
];

// Convertit une date ISO en format datetime-local (pour input HTML)
function toDatetimeLocal(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

interface FormData {
  id?: string;
  title: string;
  start_date: string;
  end_date: string;
  type: EventType;
}

const emptyForm: FormData = {
  title: "",
  start_date: "",
  end_date: "",
  type: "tournoi",
};

export default function EventsManager({ initialEvents }: Props) {
  const router = useRouter();
  const events = initialEvents;

  const [form, setForm] = useState<FormData>(emptyForm);
  const [editing, setEditing] = useState(false);
  const [formError, setFormError] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [success, setSuccess] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function startEdit(event: Event) {
    setForm({
      id: event.id,
      title: event.title,
      start_date: toDatetimeLocal(event.start_date),
      end_date: toDatetimeLocal(event.end_date),
      type: event.type as EventType,
    });
    setEditing(true);
    setSuccess("");
    setFormError("");
  }

  function cancelEdit() {
    setForm(emptyForm);
    setEditing(false);
    setFormError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormLoading(true);
    setFormError("");
    setSuccess("");

    try {
      const method = editing ? "PUT" : "POST";
      const payload = {
        ...form,
        start_date: new Date(form.start_date).toISOString(),
        end_date: new Date(form.end_date).toISOString(),
      };

      const res = await fetch("/api/events", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json() as { error?: string };
        throw new Error(data.error ?? "Erreur.");
      }

      setSuccess(editing ? "Événement modifié !" : "Événement créé !");
      setForm(emptyForm);
      setEditing(false);
      router.refresh();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur inconnue.");
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Supprimer cet événement ?")) return;

    try {
      const res = await fetch(`/api/events?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Échec de la suppression.");
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erreur inconnue.");
    }
  }

  const TYPE_COLORS: Record<EventType, string> = {
    tournoi: "text-amber-400",
    entrainement: "text-blue-400",
    autre: "text-zinc-400",
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* ─ Formulaire ─ */}
      <section>
        <h2 className="font-bebas text-2xl mb-6">
          {editing ? "Modifier l'événement" : "Nouvel événement"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Titre
            </label>
            <input
              name="title"
              type="text"
              required
              value={form.title}
              onChange={handleChange}
              placeholder="Tournoi de printemps..."
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Date de début
              </label>
              <input
                name="start_date"
                type="datetime-local"
                required
                value={form.start_date}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-zinc-600 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Date de fin
              </label>
              <input
                name="end_date"
                type="datetime-local"
                required
                value={form.end_date}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-zinc-600 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Type
            </label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-zinc-600 transition-colors"
            >
              {TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {formError && <p className="text-red-400 text-sm">{formError}</p>}
          {success && <p className="text-green-400 text-sm">{success}</p>}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={formLoading}
              className="flex-1 py-3 rounded-full font-semibold text-zinc-950 transition-opacity hover:opacity-80 disabled:opacity-50"
              style={{ backgroundColor: "var(--club-color)" }}
            >
              {formLoading
                ? "Enregistrement..."
                : editing
                ? "Enregistrer les modifications"
                : "Créer l'événement"}
            </button>
            {editing && (
              <button
                type="button"
                onClick={cancelEdit}
                className="px-6 py-3 rounded-full font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 transition-colors"
              >
                Annuler
              </button>
            )}
          </div>
        </form>
      </section>

      {/* ─ Liste ─ */}
      <section>
        <h2 className="font-bebas text-2xl mb-6">
          Tous les événements{" "}
          <span className="text-zinc-600 text-xl">({events.length})</span>
        </h2>

        {events.length === 0 ? (
          <p className="text-zinc-600 text-sm">Aucun événement créé.</p>
        ) : (
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            {events
              .sort(
                (a, b) =>
                  new Date(a.start_date).getTime() -
                  new Date(b.start_date).getTime()
              )
              .map((event) => (
                <div
                  key={event.id}
                  className="p-4 rounded-xl bg-zinc-900 border border-zinc-800"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{event.title}</p>
                      <p className="text-zinc-600 text-xs mt-0.5">
                        {new Date(event.start_date).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                      <span
                        className={`text-xs font-medium capitalize mt-1 block ${TYPE_COLORS[event.type as EventType]}`}
                      >
                        {event.type}
                      </span>
                    </div>
                    <div className="shrink-0 flex gap-3">
                      <button
                        onClick={() => startEdit(event)}
                        className="text-zinc-500 hover:text-zinc-200 transition-colors text-sm"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(event.id)}
                        className="text-zinc-700 hover:text-red-400 transition-colors text-sm"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </section>
    </div>
  );
}
