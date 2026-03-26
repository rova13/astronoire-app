/**
 * Wrapper Claude API pour la génération de contenu.
 * Utilise le modèle claude-sonnet-4-20250514.
 */

import Anthropic from "@anthropic-ai/sdk";

// Initialisation unique du client Anthropic
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface GeneratedNews {
  title: string;
  body: string;
}

/**
 * Génère une actualité pour le club via Claude.
 * @param clubName  - Nom du club (ex: "TC Vincennes")
 * @param clubCity  - Ville du club (ex: "Vincennes")
 */
export async function generateNews(
  clubName: string,
  clubCity: string
): Promise<GeneratedNews> {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 512,
    system: `Tu es le communicant du ${clubName}, club de tennis situé à ${clubCity}, Île-de-France.
Génère une courte actualité engageante (150 mots max) pour le site du club.
Thèmes possibles : résultat de tournoi, ambiance conviviale, recrutement, météo et courts.
Ton : chaleureux, communautaire, positif.
Réponds UNIQUEMENT en JSON valide, sans markdown, sans backticks :
{ "title": "...", "body": "..." }`,
    messages: [
      {
        role: "user",
        content: "Génère une nouvelle actualité pour le club.",
      },
    ],
  });

  // Extraction du texte de la réponse
  const textBlock = message.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Réponse Claude invalide : aucun bloc texte.");
  }

  // Parse du JSON retourné par Claude
  const parsed = JSON.parse(textBlock.text) as GeneratedNews;

  if (!parsed.title || !parsed.body) {
    throw new Error("Réponse Claude invalide : champs title/body manquants.");
  }

  return parsed;
}
