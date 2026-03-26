import { NextRequest, NextResponse } from "next/server";
import { addEvent, updateEvent, deleteEvent } from "@/lib/db";
import type { Event } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import type { SessionData } from "@/lib/session";
import { sessionOptions } from "@/lib/session";

// Validation du type d'événement
function isValidEventType(t: string): t is Event["type"] {
  return ["tournoi", "entrainement", "autre"].includes(t);
}

// POST /api/events → crée un événement
export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const body = await request.json() as Partial<Event>;

    if (!body.title?.trim() || !body.start_date || !body.end_date || !body.type) {
      return NextResponse.json({ error: "Champs requis manquants." }, { status: 400 });
    }
    if (!isValidEventType(body.type)) {
      return NextResponse.json({ error: "Type d'événement invalide." }, { status: 400 });
    }

    const events = addEvent({
      id: uuidv4(),
      title: body.title.trim(),
      start_date: body.start_date,
      end_date: body.end_date,
      type: body.type,
    });

    return NextResponse.json({ success: true, count: events.length }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

// PUT /api/events → modifie un événement
export async function PUT(request: NextRequest) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const body = await request.json() as Partial<Event> & { id?: string };

    if (!body.id || !body.title?.trim() || !body.start_date || !body.end_date || !body.type) {
      return NextResponse.json({ error: "Champs requis manquants." }, { status: 400 });
    }
    if (!isValidEventType(body.type)) {
      return NextResponse.json({ error: "Type d'événement invalide." }, { status: 400 });
    }

    updateEvent({
      id: body.id,
      title: body.title.trim(),
      start_date: body.start_date,
      end_date: body.end_date,
      type: body.type,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

// DELETE /api/events?id=xxx → supprime un événement
export async function DELETE(request: NextRequest) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID requis." }, { status: 400 });
  }

  deleteEvent(id);
  return NextResponse.json({ success: true });
}
