import { getClub } from "@/lib/db";
import ClubSettingsForm from "./ClubSettingsForm";

export default function AdminParametresPage() {
  const club = getClub();

  return (
    <div>
      <h1 className="font-bebas text-5xl mb-2">Paramètres du club</h1>
      <p className="text-zinc-500 mb-10">
        Modifiez les informations générales du club.
      </p>

      <div className="max-w-xl">
        <ClubSettingsForm club={club} />
      </div>
    </div>
  );
}
