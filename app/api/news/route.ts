import { NextRequest, NextResponse } from "next/server";
import { addNews, deleteNews } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import type { SessionData } from "@/lib/session";
import { sessionOptions } from "@/lib/session";

// POST /api/news → ajoute une news
export async function POST(request: NextRequest) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const body = await request.json() as { title?: string; body?: string; auto_generated?: boolean };

    if (!body.title?.trim() || !body.body?.trim()) {
      return NextResponse.json(
        { error: "Titre et contenu requis." },
        { status: 400 }
      );
    }

    const news = addNews({
      id: uuidv4(),
      title: body.title.trim(),
      body: body.body.trim(),
      published_at: new Date().toISOString(),
      auto_generated: body.auto_generated ?? false,
    });

    return NextResponse.json({ success: true, count: news.length }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

// DELETE /api/news?id=xxx → supprime une news
export async function DELETE(request: NextRequest) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID requis." }, { status: 400 });
  }

  deleteNews(id);
  return NextResponse.json({ success: true });
}
