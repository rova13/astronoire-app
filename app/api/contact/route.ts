import { NextRequest, NextResponse } from "next/server";
import { addContact } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as { nom?: string; email?: string; message?: string };

    // Validation des champs requis
    if (!body.nom?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Tous les champs sont requis." },
        { status: 400 }
      );
    }

    // Validation basique de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Adresse email invalide." },
        { status: 400 }
      );
    }

    // Sauvegarde du contact
    addContact({
      id: uuidv4(),
      nom: body.nom.trim(),
      email: body.email.trim(),
      message: body.message.trim(),
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
