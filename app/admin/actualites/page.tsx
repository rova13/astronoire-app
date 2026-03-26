import { getNewsSorted } from "@/lib/db";
import NewsManager from "./NewsManager";

export default function AdminActualitesPage() {
  const news = getNewsSorted();

  return (
    <div>
      <h1 className="font-bebas text-5xl mb-2">Actualités</h1>
      <p className="text-zinc-500 mb-10">
        Gérez les actualités publiées sur le site.
      </p>

      <NewsManager initialNews={news} />
    </div>
  );
}
