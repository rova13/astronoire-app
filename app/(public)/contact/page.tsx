import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { getClub } from "@/lib/db";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  const club = getClub();

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="font-bebas text-6xl mb-4">Nous contacter</h1>
      <p className="text-zinc-400 mb-10">
        Une question sur le {club.name} ? Remplissez le formulaire ci-dessous,
        nous vous répondrons rapidement.
      </p>

      <ContactForm />
    </div>
  );
}
