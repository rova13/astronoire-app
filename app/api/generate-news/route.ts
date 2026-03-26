import { NextRequest, NextResponse } from "next/server";
import { getClub } from "@/lib/db";
import { generateNews } from "@/lib/claude";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import type { SessionData } from "@/lib/session";
import { sessionOptions } from "@/lib/session";

export async function POST(_request: NextRequest) {
  // Vérification que l'utilisateur est admin
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const club = getClub();
    const generated = await generateNews(club.name, club.city);
    return NextResponse.json(generated);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur inconnue.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
