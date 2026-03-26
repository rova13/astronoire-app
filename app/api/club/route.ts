import { NextRequest, NextResponse } from "next/server";
import { getClub, saveClub } from "@/lib/db";
import type { Club } from "@/lib/db";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import type { SessionData } from "@/lib/session";
import { sessionOptions } from "@/lib/session";

// PUT /api/club → met à jour les paramètres du club
export async function PUT(request: NextRequest) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const body = await request.json() as Partial<Club>;
    const current = getClub();

    const updated: Club = {
      ...current,
      name: body.name?.trim() ?? current.name,
      city: body.city?.trim() ?? current.city,
      members_count:
        typeof body.members_count === "number"
          ? body.members_count
          : current.members_count,
      primary_color: body.primary_color ?? current.primary_color,
      description: body.description?.trim() ?? current.description,
    };

    saveClub(updated);
    return NextResponse.json({ success: true, club: updated });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
