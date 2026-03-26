/**
 * Helpers de lecture/écriture des fichiers JSON servant de base de données.
 * Toutes les écritures sont à effectuer côté serveur (route handlers uniquement).
 */

import fs from "fs";
import path from "path";

// Répertoire des données
const DATA_DIR = path.join(process.cwd(), "data");

// ─── Types ──────────────────────────────────────────────────────────────────

export interface Club {
  id: string;
  name: string;
  city: string;
  members_count: number;
  primary_color: string;
  logo_url: string | null;
  description: string;
}

export interface News {
  id: string;
  title: string;
  body: string;
  published_at: string; // ISO 8601
  auto_generated: boolean;
}

export interface Event {
  id: string;
  title: string;
  start_date: string; // ISO 8601
  end_date: string;   // ISO 8601
  type: "tournoi" | "entrainement" | "autre";
}

export interface Contact {
  id: string;
  nom: string;
  email: string;
  message: string;
  created_at: string; // ISO 8601
}

// ─── Helpers bas niveau ──────────────────────────────────────────────────────

/** Lit un fichier JSON et retourne son contenu parsé */
export function readJSON<T>(file: string): T {
  const filePath = path.join(DATA_DIR, file);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

/** Écrit un objet dans un fichier JSON (formaté avec 2 espaces) */
export function writeJSON<T>(file: string, data: T): void {
  const filePath = path.join(DATA_DIR, file);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// ─── Club ────────────────────────────────────────────────────────────────────

export function getClub(): Club {
  return readJSON<Club>("club.json");
}

export function saveClub(club: Club): void {
  writeJSON("club.json", club);
}

// ─── News ────────────────────────────────────────────────────────────────────

export function getNews(): News[] {
  return readJSON<News[]>("news.json");
}

/** Retourne les news triées de la plus récente à la plus ancienne */
export function getNewsSorted(): News[] {
  const news = getNews();
  return news.sort(
    (a, b) =>
      new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  );
}

export function saveNews(news: News[]): void {
  writeJSON("news.json", news);
}

/** Ajoute une news et retourne la liste mise à jour */
export function addNews(newsItem: News): News[] {
  const all = getNews();
  all.push(newsItem);
  saveNews(all);
  return all;
}

/** Supprime une news par id et retourne la liste mise à jour */
export function deleteNews(id: string): News[] {
  const all = getNews().filter((n) => n.id !== id);
  saveNews(all);
  return all;
}

// ─── Événements ──────────────────────────────────────────────────────────────

export function getEvents(): Event[] {
  return readJSON<Event[]>("events.json");
}

/** Retourne les événements à venir triés par date de début */
export function getUpcomingEvents(): Event[] {
  const now = new Date();
  return getEvents()
    .filter((e) => new Date(e.end_date) >= now)
    .sort(
      (a, b) =>
        new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
    );
}

export function saveEvents(events: Event[]): void {
  writeJSON("events.json", events);
}

export function addEvent(event: Event): Event[] {
  const all = getEvents();
  all.push(event);
  saveEvents(all);
  return all;
}

export function updateEvent(updated: Event): Event[] {
  const all = getEvents().map((e) => (e.id === updated.id ? updated : e));
  saveEvents(all);
  return all;
}

export function deleteEvent(id: string): Event[] {
  const all = getEvents().filter((e) => e.id !== id);
  saveEvents(all);
  return all;
}

// ─── Contacts ────────────────────────────────────────────────────────────────

export function getContacts(): Contact[] {
  return readJSON<Contact[]>("contacts.json");
}

export function saveContacts(contacts: Contact[]): void {
  writeJSON("contacts.json", contacts);
}

export function addContact(contact: Contact): Contact[] {
  const all = getContacts();
  all.push(contact);
  saveContacts(all);
  return all;
}
