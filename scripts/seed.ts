/**
 * Script de seed pour initialiser les données de démo.
 * Usage : npx tsx scripts/seed.ts
 */

import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import type { Club, News, Event } from "../lib/db";

const DATA_DIR = path.join(process.cwd(), "data");

function writeJSON<T>(file: string, data: T): void {
  const filePath = path.join(DATA_DIR, file);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  console.log(`✅ ${file} créé`);
}

// ─── Club ────────────────────────────────────────────────────────────────────

const club: Club = {
  id: "tc-vincennes",
  name: "TC Vincennes",
  city: "Vincennes",
  members_count: 320,
  primary_color: "#B5F23D",
  logo_url: null,
  description: "Club de tennis convivial au cœur de Vincennes depuis 1978.",
};

// ─── News ────────────────────────────────────────────────────────────────────

const now = new Date();

const news: News[] = [
  {
    id: uuidv4(),
    title: "Victoire éclatante de nos jeunes au tournoi de Montreuil !",
    body: "Quel week-end mémorable ! Nos juniors ont brillé au tournoi régional de Montreuil, remportant trois titres en simple et deux en double. Une performance qui témoigne du travail remarquable effectué tout au long de la saison. Bravo à tous nos champions en herbe et à leurs entraîneurs pour leur dévouement. Le club est fier de vous !",
    published_at: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    auto_generated: false,
  },
  {
    id: uuidv4(),
    title: "Journée portes ouvertes : venez découvrir le TC Vincennes !",
    body: "Le TC Vincennes vous invite à sa grande journée portes ouvertes le premier samedi du mois. Courts ouverts, initiations gratuites pour les débutants, rencontre avec nos équipes et présentation des formules d'abonnement 2024. Que vous soyez débutant ou confirmé, venez partager notre passion du tennis dans une ambiance chaleureuse et conviviale. Inscriptions sur place.",
    published_at: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    auto_generated: false,
  },
  {
    id: uuidv4(),
    title: "🎾 Printemps sur les courts : la saison bat son plein !",
    body: "Avec le retour du soleil, les courts du TC Vincennes sont en pleine effervescence ! Les créneaux d'entraînement affichent complet et l'ambiance est au rendez-vous. N'attendez plus pour réserver votre terrain via l'application du club. Rappel : les cours du mardi soir reprennent le 15 avril. À vos raquettes !",
    published_at: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    auto_generated: true,
  },
];

// ─── Événements ──────────────────────────────────────────────────────────────

const tomorrow = new Date(now);
tomorrow.setDate(tomorrow.getDate() + 1);

const inFifteenDays = new Date(now);
inFifteenDays.setDate(inFifteenDays.getDate() + 15);

const inSixWeeks = new Date(now);
inSixWeeks.setDate(inSixWeeks.getDate() + 42);

const events: Event[] = [
  {
    id: uuidv4(),
    title: "Tournoi Interne Printemps 2024",
    start_date: new Date(inFifteenDays.setHours(9, 0, 0, 0)).toISOString(),
    end_date: new Date(inFifteenDays.setHours(18, 0, 0, 0)).toISOString(),
    type: "tournoi",
  },
  {
    id: uuidv4(),
    title: "Entraînement collectif adultes",
    start_date: new Date(tomorrow.setHours(18, 30, 0, 0)).toISOString(),
    end_date: new Date(tomorrow.setHours(20, 0, 0, 0)).toISOString(),
    type: "entrainement",
  },
  {
    id: uuidv4(),
    title: "Assemblée Générale annuelle du club",
    start_date: new Date(inSixWeeks.setHours(19, 0, 0, 0)).toISOString(),
    end_date: new Date(inSixWeeks.setHours(21, 0, 0, 0)).toISOString(),
    type: "autre",
  },
];

// ─── Exécution ───────────────────────────────────────────────────────────────

console.log("🌱 Initialisation des données de démo...\n");

writeJSON("club.json", club);
writeJSON("news.json", news);
writeJSON("events.json", events);
writeJSON("contacts.json", []);

console.log("\n✨ Seed terminé ! Lancez 'npm run dev' pour démarrer.");
