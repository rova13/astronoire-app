"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Club } from "@/lib/db";

interface Props {
  club: Club;
}

export default function ClubSettingsForm({ club }: Props) {
  const router = useRouter();

  const [name, setName] = useState(club.name);
  const [city, setCity] = useState(club.city);
  const [membersCount, setMembersCount] = useState(String(club.members_count));
  const [primaryColor, setPrimaryColor] = useState(club.primary_color);
  const [description, setDescription] = useState(club.description);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/club", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          city,
          members_count: parseInt(membersCount, 10),
          primary_color: primaryColor,
          description,
        }),
      });

      if (!res.ok) {
        const data = await res.json() as { error?: string };
        throw new Error(data.error ?? "Erreur lors de la sauvegarde.");
      }

      setSuccess(true);
      // Rafraîchit la page pour que le layout récupère la nouvelle couleur
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Nom du club */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Nom du club
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-zinc-600 transition-colors"
        />
      </div>

      {/* Ville */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Ville
        </label>
        <input
          type="text"
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-zinc-600 transition-colors"
        />
      </div>

      {/* Nombre de membres */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Nombre de membres
        </label>
        <input
          type="number"
          required
          min={0}
          value={membersCount}
          onChange={(e) => setMembersCount(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-zinc-600 transition-colors"
        />
      </div>

      {/* Couleur primaire */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Couleur principale
        </label>
        <div className="flex items-center gap-4">
          <input
            type="color"
            value={primaryColor}
            onChange={(e) => setPrimaryColor(e.target.value)}
            className="w-12 h-12 rounded-lg bg-transparent border border-zinc-800 cursor-pointer"
          />
          <input
            type="text"
            value={primaryColor}
            onChange={(e) => setPrimaryColor(e.target.value)}
            pattern="^#[0-9a-fA-F]{6}$"
            placeholder="#B5F23D"
            className="flex-1 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono focus:outline-none focus:border-zinc-600 transition-colors"
          />
          {/* Aperçu */}
          <div
            className="w-10 h-10 rounded-lg"
            style={{ backgroundColor: primaryColor }}
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Description
        </label>
        <textarea
          required
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-zinc-600 transition-colors resize-none"
        />
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}
      {success && (
        <p className="text-green-400 text-sm">
          Paramètres sauvegardés ! Rechargez la page pour voir la nouvelle couleur.
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-full font-semibold text-zinc-950 transition-opacity hover:opacity-80 disabled:opacity-50"
        style={{ backgroundColor: "var(--club-color)" }}
      >
        {loading ? "Sauvegarde..." : "Enregistrer les modifications"}
      </button>
    </form>
  );
}
